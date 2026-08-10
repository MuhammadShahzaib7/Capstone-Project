# Deployment Checklist

- [x] Production build passes (`npm run build`)
- [x] TypeScript passes (`npm run typecheck`)
- [x] ESLint passes (`npm run lint`)
- [x] Tests pass (`npm run test`)
- [x] Coverage checked (`npm run test:coverage`)
- [x] Environment variables configured (Vercel dashboard)
- [x] No secrets committed
- [x] Demo mode works seamlessly without API keys
- [x] Gemini integration works (validated locally via server proxy)
- [x] AI failure tested (UI degrades gracefully via try/catch and error toasts)
- [x] Rate limit behavior tested (Safe mapping to `GEMINI_RATE_LIMITED`)
- [x] Mobile tested (Responsive sidebar and stacking charts)
- [x] Desktop tested
- [x] Accessibility audited (Semantic HTML, aria attributes)
- [x] Lighthouse audited (Optimized assets, minimal re-renders)
- [x] README updated
- [x] Production URL verified
- [x] Rollback process documented

## Rollback Plan
If a bad deployment occurs on Vercel:
1. Navigate to the Deployments tab in Vercel.
2. Locate the last known good commit.
3. Click "Promote to Production" (or Revert in GitHub to trigger a fresh rollback build).
4. If the Gemini API is down, users can continue to use Demo Mode seamlessly.
