
import React from 'react';

const DesignPRD: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto py-20 text-white/80 leading-relaxed font-normal">
      <h1 className="text-4xl font-bold text-white mb-4">Conductor Design System & PRD</h1>
      <p className="text-white/40 mb-12">Version 1.0.0 — Authored for Senior Engineering and Design Architecture</p>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2">1. Visual Philosophy: Ground Truth Extraction</h2>
        <p className="mb-4">
          Conductor’s aesthetic is founded on the concept of <strong>Operational Seriousness</strong>. 
          Replicated directly from provided architectural patterns, the interface avoids the typical SaaS "softness" 
          in favor of hard edges, high-contrast typography, and a "Control Plane" layout.
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Darkness as Foundation:</strong> Pure black (#000000) is the base. Surfaces do not use shades of grey for depth, but rather low-opacity white overlays (1-5%) and thin borders.</li>
          <li><strong>Textual Authority:</strong> Following the provided images, the hierarchy is driven by font weight rather than size. Bold and Black weights communicate stability.</li>
          <li><strong>Infrastructure Logic:</strong> UI components should look "assembled," with visible grid lines and structural dividers that mimic industrial control panels.</li>
        </ul>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2">2. Typography System</h2>
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="text-[10px] uppercase tracking-widest mb-2 opacity-40">Headings</div>
            <div className="text-2xl font-black">Inter / Black / -0.05em</div>
          </div>
          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="text-[10px] uppercase tracking-widest mb-2 opacity-40">Body</div>
            <div className="text-2xl font-medium">Inter / Medium / 0em</div>
          </div>
        </div>
        <p>
          Typography must never feel "airy." Headings are dense and intentional. Letter spacing is tight on headers 
          to create a "blocky," structural feel, while technical labels use expanded tracking (0.3em) for legibility at small sizes.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2">3. Component Logic</h2>
        <h3 className="text-lg font-bold text-white mb-4">A. The "Orchestration" Card</h3>
        <p className="mb-4">
          Cards are defined by a 1px border with a 0.08 opacity. On hover, the border transition to 0.2 opacity. 
          Background blur (backdrop-filter: blur(20px)) is applied to all container elements to ensure separation from background textures.
        </p>
        <h3 className="text-lg font-bold text-white mb-4">B. The "Bento" System</h3>
        <p className="mb-4">
          Derived from the Linear/Hyperstudio pattern, grids use a 24px gutter. Larger blocks contain primary technical visualizations, 
          while secondary blocks provide telemetry (status indicators, social proof counts).
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2">4. Motion Architecture</h2>
        <p className="mb-4">Motion is <strong>Subtle and Functional</strong>. There are no decorative spins or bounces.</p>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Transitions:</strong> 300ms ease-out is the global standard.</li>
          <li><strong>Scroll Fades:</strong> Components softly interpolate (opacity 0 to 1, translate-y: 10px to 0px) as they enter the viewport.</li>
          <li><strong>State Indicators:</strong> Pulse animations are limited to active system processes (green status dots).</li>
        </ul>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2">5. Visual Texture</h2>
        <p className="mb-4">
          To avoid a "flat" digital feel, three layers of texture are applied:
        </p>
        <ol className="list-decimal pl-6 space-y-3">
          <li><strong>Grid Overlay:</strong> A repeating 40px SVG grid at 3% opacity.</li>
          <li><strong>Diamond Pattern:</strong> A generative scatter of 45-degree rotated 1px diamonds in the lower hero region.</li>
          <li><strong>Glow Voids:</strong> Large, low-opacity radial gradients (blue/white) placed behind primary content areas to simulate depth.</li>
        </ol>
      </section>

      <section className="bg-white/5 p-8 rounded-2xl border border-white/10">
        <h2 className="text-xl font-bold text-white mb-4">6. Technical Implementation Notes</h2>
        <code className="block text-xs font-mono text-white/50 space-y-1">
          // Container constraints <br />
          max-width: 1280px; <br />
          padding: 0 24px; <br />
          <br />
          // Primary Button Styles <br />
          background: #fff; <br />
          color: #000; <br />
          border-radius: 9999px; <br />
          letter-spacing: 0.2em; <br />
          text-transform: uppercase;
        </code>
      </section>
    </article>
  );
};

export default DesignPRD;
