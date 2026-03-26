import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";

const router = Router();

const ANALYSIS_PROMPT = `You are analyzing a geometric image for mathematical content. Identify:

1. **Symmetry Group**: The wallpaper group (e.g., p4m, p6m, cmm) or point group (e.g., C6, D8) present
2. **GEA Primitives**: Which geometric element architecture primitives are present: Point, Line, Angle, Curve, Plane, Triangle, Square, Circle, Star, Polygon
3. **Tessellation Type**: regular, semi-regular, aperiodic, radial, frieze, or none
4. **Mathematical Ratios**: Notable proportions (golden ratio φ, √2, √3, etc.)
5. **Governing Formulas**: LaTeX formulas describing the geometry (use KaTeX-compatible LaTeX)
6. **Description**: A concise description of what mathematical structures are visible
7. **Cultural Context**: If recognizable, identify the cultural tradition (Islamic, Persian, Hellenic, Mesopotamian, Celtic, etc.)

Respond in this exact JSON format:
{
  "symmetryGroup": "p6m",
  "primitives": ["Circle", "Line", "Triangle"],
  "tessellationType": "regular hexagonal",
  "ratios": ["√3 : 1", "60° angular division"],
  "formulas": ["\\\\frac{2\\\\pi}{n}", "r = a \\\\cdot e^{b\\\\theta}"],
  "description": "A hexagonal tessellation with...",
  "culturalContext": "Islamic geometric tradition..."
}

Only return valid JSON. No markdown code blocks.`;

router.post("/analyze-geometry", async (req, res) => {
  try {
    const { image, mediaType } = req.body;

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
      max_tokens: 1500,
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
              text: ANALYSIS_PROMPT,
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

    const parsed = JSON.parse(textBlock.text);
    res.json(parsed);
  } catch (err: any) {
    console.error("Image analysis error:", err);
    res.status(500).json({ error: err.message || "Analysis failed" });
  }
});

export default router;
