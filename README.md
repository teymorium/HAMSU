# HAMSU — همسو

**Your Life, In Sync.**

A Persian-first personal management workspace for time, work, income, education, and personal finance.

## Current foundation
- React + TypeScript + Vite.
- Responsive Persian RTL dashboard.
- Graphite and mint glassmorphism visual system.
- Glass panels respond subtly to mouse movement with 3D tilt.
- Touch devices and reduced-motion preferences use a static interaction.
- GitHub Actions workflow prepared for GitHub Pages deployment.

## Run locally
Requires Node.js 22+.

    npm install
    npm run dev

Build and type-check:

    npm run build
    npm run typecheck

In repository Settings → Pages, choose GitHub Actions as the deployment source. The Vite base path is configured for /HAMSU/.

## Data and security status
Dashboard numbers are not fabricated. The checklist is temporary UI state and is not saved to a database. Supabase has not yet been provisioned or connected; authentication and persistent personal data are not active. Never put service-role keys or secrets in frontend code.

See docs/PROJECT-STATUS.md for the roadmap.
