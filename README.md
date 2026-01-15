# Conductor | Multi-Platform Email Campaign Orchestrator

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)

**Conductor** is a high-fidelity, industrial-grade control plane designed for unified email campaign orchestration. It allows organizations to design once and deploy across 15+ email service providers (ESPs) with unified analytics and infrastructure-level control.

##  Visual Philosophy: Operational Seriousness

Derived from high-end architectural patterns, Conductor's design avoids the typical "softness" of modern SaaS. It embraces **Operational Seriousness** through:

- **Control Plane Aesthetic:** A "dark-first" interface using pure black (#000000) as the foundation with low-opacity white overlays for depth.
- **Textual Authority:** High-contrast typography where hierarchy is driven by weight rather than just size.
- **Infrastructure Logic:** UI components that feel assembled, mimicking industrial control panels with visible grid lines and structural dividers.
- **Functional Motion:** Subtle, non-decorative animations that explain system processes, orchestration, and data aggregation.

##  Key Features

- **Unified Orchestration:** Deploy campaigns to Mailchimp, SendGrid, HubSpot, Klaviyo, and more from a single interface.
- **Bento Grid Analytics:** High-density telemetry and visualization of campaign health across platforms.
- **Architecture-First Design:** A PRD-driven development process ensuring consistency across all components.
- **System Stability Monitoring:** Real-time visual indicators of deployment protocol health and ESP status.
- **Internal Design PRD:** An integrated Design PRD view for senior engineers and architects.

##  Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Language:** TypeScript
- **Fonts:** Inter (Black, Bold, Medium)

##  Project Structure

```text
├── components/
│   ├── BentoGrid.tsx            # Multi-scale feature visualization
│   ├── DesignPRD.tsx           # Integrated design documentation
│   ├── FeatureArchitecture.tsx   # Core platform capabilities
│   ├── Hero.tsx                # Main entry point and orchestration mock
│   ├── Navbar.tsx              # Sticky navigation with system status
│   ├── Pricing.tsx             # Infrastructure-based pricing models
│   └── TestimonialsMasonry.tsx  # Social proof and orchestration case studies
├── constants.tsx               # Global design tokens and SVG patterns
├── App.tsx                     # Main application entry
├── index.css                   # Global styles and Tailwind imports
└── types.ts                    # Component and data type definitions
```

## 🛠 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone [repository-url]
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

### Production Build

Build the project for production:
```bash
npm run build
```

##  Design Tokens

| Property | Value |
| :--- | :--- |
| **Background** | `#000000` |
| **Surface** | `rgba(255, 255, 255, 0.05)` |
| **Border** | `rgba(255, 255, 255, 0.08)` |
| **Accent** | `#FFFFFF` |
| **Typography** | Inter (400, 500, 600, 700) |

---

Developed with a focus on **Reliability**, **Control**, and **Precision**.