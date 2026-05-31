import React from "react";
import { GeometricDivider } from "@/components/ui/svg-icons";

export default function CTA() {
  return (
    <section className="py-32 px-6 relative z-10 bg-card border-t border-primary/20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtNGgtMnY0aC00djJoNHY0aDJ2LTRoNHYtMmgtNHptMC0zMFYwaC0ydjRoLTR2Mmg0djRoMnYtNGg0VjRoLTR6TTYgMzR2LTRIMnY0SDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNHYtNEgydjRHMHYyaDR2NGgyViRoNHYtMkg2eiIgZmlsbD0iI2Q0YWYzNyIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-50 z-0" />
      
      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Pilot a Week</h2>
          <p className="text-foreground/70">
            Bring Time Detectives to your school, camp, or community.
          </p>
        </div>

        <form className="space-y-6 bg-background p-8 border border-border" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-foreground/80 mb-2 font-serif">Name</label>
              <input type="text" className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" placeholder="Your name" />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-foreground/80 mb-2 font-serif">Email</label>
              <input type="email" className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" placeholder="your@email.com" />
            </div>

            <div>
              <label className="block text-sm font-bold text-foreground/80 mb-2 font-serif">Role</label>
              <select className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors appearance-none">
                <option value="parent">Parent</option>
                <option value="teacher">Teacher</option>
                <option value="camp_director">Camp Director</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-foreground/80 mb-2 font-serif">Message</label>
              <textarea className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors h-32 resize-none" placeholder="Tell us about your organization..." />
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-primary text-primary-foreground font-serif font-bold text-lg hover:bg-primary/90 transition-colors">
            Request Pilot Info
          </button>
        </form>
      </div>
    </section>
  );
}