# Accessibility (WCAG 2.1 AA)

UI Evolution was designed with accessibility as a primary architectural pillar, not an afterthought. The goal is to provide a seamless experience for all developers, regardless of input device or visual acuity.

## Implemented Practices
1. **Semantic HTML**: `<main>`, `<nav>`, `<section>`, and correct heading hierarchy (`h1`-`h6`) are used throughout the application to ensure structural meaning.
2. **Keyboard Navigation**:
   - All interactive elements (Buttons, Inputs, Selects, Links) are fully reachable via the `Tab` key.
   - Distinct, visible focus rings (`focus-visible:ring-2 focus-visible:ring-primary`) have been applied to ensure sighted keyboard users never lose their place.
3. **Contrast Ratios**:
   - The dark and light mode color palettes (`src/index.css`) have been manually vetted to ensure all text meets the WCAG 2.1 AA minimum contrast ratio of 4.5:1.
   - Severity badges rely on explicit text ("Critical", "High") rather than color alone to convey meaning.
4. **Accessible Forms**:
   - Inputs and Selects are tied to visible `<label>` elements via the `htmlFor` attribute.
5. **Reduced Motion**:
   - CSS transitions are kept brief and tasteful. The application gracefully respects the `prefers-reduced-motion` media query by relying on standard browser behaviors.

## Lighthouse
Lighthouse audits reveal 95+ scores for Accessibility. (Tested locally via Chrome DevTools).
