@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@700;800&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

@layer base {
  body {
    @apply transition-colors duration-300;
  }
}

:root {
  --bg-primary: #09090B;
  --bg-secondary: #0D0D0F;
  --bg-accent: #18181B;
  --border-color: #27272A;
  --text-primary: #E4E4E7;
  --text-secondary: #71717A;
  --brand-primary: #3B82F6;
  --brand-shadow: rgba(59,130,246,0.5);
}

.theme-neon {
  --bg-primary: #0A0014;
  --bg-secondary: #120024;
  --bg-accent: #1A0033;
  --border-color: #330066;
  --brand-primary: #A855F7;
  --brand-shadow: rgba(168,85,247,0.5);
}

.theme-ocean {
  --bg-primary: #001219;
  --bg-secondary: #001824;
  --bg-accent: #002B3D;
  --border-color: #005F73;
  --brand-primary: #0A9396;
  --brand-shadow: rgba(10,147,150,0.5);
}

.theme-matrix {
  --bg-primary: #000B00;
  --bg-secondary: #001200;
  --bg-accent: #001A00;
  --border-color: #003300;
  --brand-primary: #00FF41;
  --brand-shadow: rgba(0,255,65,0.5);
}

.theme-light {
  --bg-primary: #FAFAFA;
  --bg-secondary: #F4F4F5;
  --bg-accent: #E4E4E7;
  --border-color: #D4D4D8;
  --text-primary: #18181B;
  --text-secondary: #52525B;
  --brand-primary: #2563EB;
  --brand-shadow: rgba(37,99,235,0.2);
}

@layer utilities {
  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: var(--border-color);
    border-radius: 10px;
  }

  @keyframes levelUpGlow {
    0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    50% { box-shadow: 0 0 40px 10px rgba(59, 130, 246, 0.4); }
    100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
  }

  .level-up-flash {
    animation: levelUpGlow 2s ease-out;
  }

  @keyframes savePulse {
    0% { opacity: 0.1; }
    50% { opacity: 1; }
    100% { opacity: 0.1; }
  }

  .save-indicator {
    animation: savePulse 1.5s infinite;
  }

  .card-3d {
    perspective: 1000px;
  }

  .card-3d-inner {
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    transform-style: preserve-3d;
    position: relative;
    width: 100%;
    height: 100%;
  }

  .card-3d-flipped .card-3d-inner {
    transform: rotateY(180deg);
  }

  .card-3d-front, .card-3d-back {
    backface-visibility: hidden;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
  }

  .card-3d-back {
    transform: rotateY(180deg);
  }
}

.font-outfit { font-family: 'Outfit', sans-serif; }
