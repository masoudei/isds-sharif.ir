## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Design, UI, and Motion Skills

Load and follow the matching skill before UI, motion, or interaction work:

- Overall UI polish and interaction details: `emil-design-eng`
- New animation or transition: `animate`
- Reviewing motion quality: `review-animations`
- Auditing/improving existing motion: `improve-animations`
- Finding places that need motion: `find-animation-opportunities`
- Removing unnecessary motion: `remove-animations`
- Coordinating multiple moving elements: `choreograph`
- Animation performance/jank: `animation-performance`
- Drag, swipe, sheets, gestures: `gestures`
- Interruptible animations: `interrupt-ui`
- Mobile/native-feel issues: `mobile-native`
- Layout shift/CLS: `fix-layout-shift`
- Worst-case data stress testing: `break-ui`
- Choosing a UI library: `pick-ui-library`
- Naming a motion effect: `animation-vocabulary`
- Turning design corrections into project rules: `learn-taste`
- Unsure which skill fits: `ask-emil`

Skip `animate-expo`, `write-swift`, and `ask-sonner` unless the task explicitly involves Expo/React Native, Swift, or Sonner.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Delivery Workflow

After every change:

1. Review the diff and verify the implementation.
2. Run the relevant tests/checks; fix any issues and re-verify until everything passes.
3. Update findings and related docs, then commit and push the changes.
4. Create or update the pull request with a concise summary and verification results.
