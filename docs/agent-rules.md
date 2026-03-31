Component modification rules:

1. Do not change default behavior of existing components.
2. Only extend components with new props (variant, size).
3. Avoid modifying Button/Input/Card base styles unless explicitly requested.
4. Prefer creating variants instead of changing defaults.


For flow screens:
- Use primaryLabel + primaryHref only when the CTA is a simple navigation link.
- Use primaryAction when the CTA needs logic before navigation, such as saving store state, validation, or conditional routing.