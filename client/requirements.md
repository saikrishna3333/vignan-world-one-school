## Packages
framer-motion | Essential for premium animations, page transitions, and scroll reveals
lucide-react | Iconography throughout the application
react-hook-form | Managing form state for Admissions and Contact
@hookform/resolvers | Form validation with Zod schemas

## Notes
Tailwind Config - extend fontFamily and colors:
theme: {
  extend: {
    fontFamily: {
      sans: ["var(--font-sans)"],
      display: ["var(--font-display)"],
    },
    colors: {
      primary: {
        DEFAULT: "hsl(var(--primary))",
        foreground: "hsl(var(--primary-foreground))",
      },
      secondary: {
        DEFAULT: "hsl(var(--secondary))",
        foreground: "hsl(var(--secondary-foreground))",
      },
      accent: {
        DEFAULT: "hsl(var(--accent))",
        foreground: "hsl(var(--accent-foreground))",
      }
    }
  }
}
