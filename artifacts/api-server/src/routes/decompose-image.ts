import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import dns from "dns/promises";
import net from "net";

const router = Router();

class UrlValidationError extends Error {}

function ipIsPrivate(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === "::1" || lower === "::") return true;
    if (lower.startsWith("fc") || lower.startsWith("fd")) return true;
    if (lower.startsWith("fe80")) return true;
    const mapped = lower.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return ipIsPrivate(mapped[1]);
    return false;
  }
  return true;
}

async function assertPublicHost(hostname: string): Promise<void> {
  let records;
  try {
    records = await dns.lookup(hostname, { all: true });
  } catch {
    throw new UrlValidationError("Could not resolve the image host");
  }
  if (records.length === 0) {
    throw new UrlValidationError("Could not resolve the image host");
  }
  for (const r of records) {
    if (ipIsPrivate(r.address)) {
      throw new UrlValidationError("Refusing to fetch from a private or internal address");
    }
  }
}

async function safeFetchImage(initialUrl: string, maxRedirects = 3): Promise<Response> {
  let current = initialUrl;
  for (let i = 0; i <= maxRedirects; i++) {
    let parsed: URL;
    try {
      parsed = new URL(current);
    } catch {
      throw new UrlValidationError("A valid http(s) image URL is required");
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new UrlValidationError("Only http(s) image URLs are allowed");
    }
    await assertPublicHost(parsed.hostname);

    const res = await fetch(current, {
      headers: {
        "User-Agent": "SacredGeometry/1.0 (geometry education app)",
        Accept: "image/*",
      },
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) return res;
      current = new URL(location, current).toString();
      continue;
    }
    return res;
  }
  throw new UrlValidationError("Too many redirects while fetching the image");
}

const DECOMPOSITION_PROMPT = `You are a master drawing instructor analyzing an image to teach someone how to reconstruct it from geometric primitives. Your goal is to decompose this image into its structural skeleton — NOT to describe every detail, but to reveal the repeating geometric logic underneath.

Analyze this image and return a structured decomposition following these exact steps:

1. **Center & Axes**: Find the center point of the composition. Identify the primary symmetry type (radial, bilateral, grid, or asymmetric). Count the number of main axes/spokes.

2. **Outer Boundary**: Describe the overall boundary shape (circle, square, rectangle, irregular). Give approximate proportions.

3. **Concentric Zones**: Divide the composition into 2-4 concentric zones from center outward (e.g., center hub, middle ring, outer ring). Describe what fills each zone in terms of shape families, NOT individual details.

4. **Repeat Unit**: Identify the smallest repeating unit (wedge for radial, tile for grid, half for bilateral). Describe it as degrees of a circle or fraction of the whole.

5. **Primitive Shapes**: Within one repeat unit, list ONLY the largest primitive shapes. For each, give: shape type (circle, arc, triangle, diamond/kite, polygon, star-point, petal, line), approximate relative position (center/inner/middle/outer), and approximate relative size (small/medium/large).

6. **Construction Order**: List the order you would draw the primitives to rebuild one repeat unit, from largest/most structural to smallest/decorative.

7. **Subdivision Details**: After the main primitives, list the secondary internal divisions (line splits, smaller inscribed shapes, decorative fills) as a separate layer.

8. **Drawing Instructions**: Write 5-8 concise step-by-step instructions for someone to draw this by hand, starting from the center outward.

Respond in this exact JSON format (no markdown code blocks):
{
  "imageType": "radial mandala" | "bilateral portrait" | "grid tessellation" | "architectural" | "organic" | "other",
  "symmetry": {
    "type": "radial" | "bilateral" | "grid" | "asymmetric",
    "foldCount": 6,
    "description": "6-fold radial symmetry with mirror lines"
  },
  "boundary": {
    "shape": "circle",
    "aspectRatio": "1:1"
  },
  "zones": [
    {
      "name": "Center Hub",
      "radiusRange": "0-15%",
      "description": "Small central rosette or void"
    },
    {
      "name": "Middle Ring",
      "radiusRange": "15-60%",
      "description": "Primary structural shapes"
    },
    {
      "name": "Outer Ring",
      "radiusRange": "60-100%",
      "description": "Peripheral petal or border elements"
    }
  ],
  "repeatUnit": {
    "type": "wedge",
    "angle": 60,
    "fraction": "1/6",
    "description": "One 60-degree slice containing..."
  },
  "primitives": [
    {
      "id": "p1",
      "shape": "arc",
      "zone": "middle",
      "relativeSize": "large",
      "description": "Main petal arc spanning the wedge"
    }
  ],
  "constructionOrder": [
    "Draw the outer boundary circle",
    "Mark the center point",
    "Draw 6 radial spokes at 60° intervals",
    "In one wedge, draw the large petal arc",
    "Add the kite/diamond shape",
    "Inscribe the small circle at the intersection",
    "Repeat the wedge around the center"
  ],
  "subdivisions": [
    "Each petal is divided by a central vein line",
    "The kite shape has internal cross-hatching"
  ],
  "drawingInstructions": [
    "Step 1: Draw a large circle. Mark the center.",
    "Step 2: Draw 6 lines through the center, 60° apart.",
    "Step 3: Focus on one wedge only...",
    "Step 4: ...",
    "Step 5: Repeat this wedge 5 more times around the center.",
    "Step 6: Add subdivisions last."
  ],
  "successCondition": "You understand this image when you can draw one wedge and repeat it 6 times to rebuild the whole design."
}

Important rules:
- Do NOT begin by tracing every line. Start with the largest structural elements.
- Treat the image as one repeated unit, not many unrelated shapes.
- Prioritize center, axis, repetition, and primitive shape families.
- Work from largest shapes to smallest details.
- Keep symmetry consistent.
- For portraits/faces: use bilateral symmetry, identify the planes of the face as geometric blocks.
- For tessellations: identify the fundamental domain tile.
- Return valid JSON only. No markdown code blocks.`;

const ALLOWED_MEDIA_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];

router.post("/decompose-image", async (req, res) => {
  try {
    let { image, mediaType } = req.body;
    const { imageUrl } = req.body;

    if (!image && imageUrl) {
      if (typeof imageUrl !== "string") {
        res.status(400).json({ error: "A valid http(s) image URL is required" });
        return;
      }
      try {
        const imgRes = await safeFetchImage(imageUrl);
        if (!imgRes.ok) {
          res.status(502).json({ error: `Could not fetch image (status ${imgRes.status})` });
          return;
        }
        const contentType = (imgRes.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
        if (!ALLOWED_MEDIA_TYPES.includes(contentType)) {
          res.status(415).json({ error: `Unsupported image type: ${contentType || "unknown"}` });
          return;
        }
        const declaredLength = Number(imgRes.headers.get("content-length") || "0");
        if (declaredLength > 10 * 1024 * 1024) {
          res.status(413).json({ error: "Image is too large (over 10 MB)" });
          return;
        }
        const buf = Buffer.from(await imgRes.arrayBuffer());
        if (buf.byteLength > 10 * 1024 * 1024) {
          res.status(413).json({ error: "Image is too large (over 10 MB)" });
          return;
        }
        image = buf.toString("base64");
        mediaType = contentType;
      } catch (fetchErr: any) {
        if (fetchErr instanceof UrlValidationError) {
          res.status(400).json({ error: fetchErr.message });
          return;
        }
        console.error("Image fetch error:", fetchErr);
        res.status(502).json({ error: "Failed to download the image from its URL" });
        return;
      }
    }

    if (!image || !mediaType) {
      res.status(400).json({ error: "Image data and media type are required" });
      return;
    }

    const client = new Anthropic({
      baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
      apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY,
    });

    const response = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 3000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: image,
              },
            },
            {
              type: "text",
              text: DECOMPOSITION_PROMPT,
            },
          ],
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      res.status(500).json({ error: "No text response from AI" });
      return;
    }

    let rawText = textBlock.text.trim();
    const fenceMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) {
      rawText = fenceMatch[1].trim();
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      console.error("Failed to parse AI response as JSON:", rawText.substring(0, 200));
      res.status(502).json({ error: "AI returned an invalid response. Please try again." });
      return;
    }

    res.json(parsed);
  } catch (err: any) {
    console.error("Decomposition error:", err);
    res.status(500).json({ error: err.message || "Decomposition failed" });
  }
});

export default router;
