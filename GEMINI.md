When designing or building any UI, always follow these 20 UX/UI principles:

1. **Text before assets**: Render readable text, labels, and layout structure immediately without blocking on images, icons, or heavy media. Reserve space for media to prevent layout shifts.
2. **Undo, don’t confirm**: Prefer immediate execution with an "Undo" toast/action over interrupting users with confirmation modals. Only use confirmation dialogs for truly irreversible, high-risk actions.
3. **Highlight differences only**: In comparisons, settings, diffs, or tier tables, visually emphasize only what differs or changed instead of giving identical items equal visual weight.
4. **Show password rules upfront**: Display password requirements visibly before the user submits, and update each rule's status in real time as they type.
5. **Mark optional fields**: Label optional inputs explicitly (e.g., `(optional)`) instead of putting `*` on every required field.
6. **Descriptive button text**: Use clear, action-specific labels (e.g., "Create project", "Delete account", "Send invite") instead of generic text like "Submit", "OK", or "Yes".
7. **Format hints upfront**: Show expected formats, constraints, or examples (e.g., `YYYY-MM-DD`, max file size, allowed characters) before input—never wait for a validation error to explain the format.
8. **Visible keyboard focus**: Preserve or implement clear, high-contrast `:focus-visible` indicators on every interactive element (buttons, links, inputs, custom controls). Never suppress focus outlines without a visible replacement.
9. **Contrast every state**: Verify accessible contrast (WCAG AA+) across all states—default, hover, active, focus, selected, disabled, error, and placeholder text.
10. **Readable mobile tables**: Never let tables become cramped or unreadable on small screens. Adapt them for mobile using stacked card views, responsive column prioritization, or clean horizontally scrollable containers with clear affordances.
11. **Sticky action bar**: Keep the primary CTA/action bar sticky or easily reachable on long scrollable views and mobile product/checkout pages.
12. **One primary button**: Limit each screen or section to one high-emphasis primary CTA; style secondary actions as links, ghost, or outline buttons.
13. **Total price upfront**: Display full cost breakdowns (subtotal, shipping, taxes, fees) early in carts and pricing summaries—never hide fees until the final step.
14. **Live preview**: When users customize options (colors, text, themes, layouts), update a live preview immediately.
15. **Forgiving search**: Support partial matches, case-insensitivity, and typo-tolerant filtering in search inputs.
16. **Icons need labels**: Pair icons with visible text labels unless the icon is universally unambiguous (and always provide accessible labels).
17. **Inline validation**: Validate form fields inline (on blur or as appropriate) with clear success/error states instead of waiting for submit.
18. **Address autocomplete**: Include proper HTML `autocomplete` attributes (`street-address`, `address-level2`, `postal-code`, etc.) and support address auto-fill where applicable.
19. **Smart defaults**: Pre-select sensible, safe defaults (e.g., quantity `1`, user's region, recommended option) to reduce unnecessary clicks.
20. **Recently viewed**: In catalog, e-commerce, or multi-item workflows, surface recently viewed items for quick return access.

---

# Anti-AI-Slop UI/UX Rules

When designing or building any UI, actively avoid generic "AI-generated" design clichés. Every visual and structural choice must serve the actual product, content, and user task.

## 1. Color & Surface Restraint
- **Avoid default AI palettes:** Do not default to purple/indigo-to-cyan gradients, dark `#09090b` backgrounds with neon glows, or gratuitous glassmorphism (`backdrop-blur` on every card).
- **Use intentional hierarchy:** Choose a restrained, domain-appropriate palette with 1 primary accent, neutral surfaces, and clear semantic colors.

## 2. Layout & Composition
- **Avoid cookie-cutter templates:** Do not force every page into "centered hero + two pill buttons + 3-column icon-box feature grid + bento grid."
- **Match layout to content:** Vary section rhythm, density, and alignment based on what the user actually needs to read or do.
- **Stop nesting cards inside cards:** Avoid wrapping every element in `rounded-2xl` containers with heavy drop shadows. Use whitespace, typography, and subtle 1px borders for separation.

## 3. Copy, Data & Micro-details
- **No buzzword or placeholder slop:** Never use generic filler like *"Revolutionize your workflow"*, *"Supercharge your productivity"*, *"10x faster"*, *"Acme Corp"*, or fabricated testimonials/metrics unless explicitly requested.
- **No decorative badge/emoji spam:** Do not put sparkles (`✨`), `"AI-Powered"` pills, pulsing status dots, or emojis next to every heading, button, and list item. Use badges only for real state.
- **No fake charts or mock widgets:** Do not add decorative sparklines, progress rings, or dummy analytics just to fill space.

## 4. Icons & Typography
- **Purposeful iconography:** Only use icons when they aid quick recognition or save space—not as decoration on every bullet point or label.
- **Real typographic scale:** Establish clear contrast between headings, body, and metadata using size, weight, and spacing rather than making everything small muted gray text.

## 5. Real-World States & Accessibility
- **Design beyond the happy path:** Handle long text/truncation, empty states, loading states, error states, and small mobile viewports—not just ideal 2-word labels on a 1440px screen.
- **Accessible contrast & motion:** Meet WCAG AA contrast on all text and interactive states (including muted, disabled, and placeholder text). Keep animations purposeful, subtle, and respectful of `prefers-reduced-motion`.
- **No unrequested UI chrome:** Do not add fake notification bells, profile menus, theme switchers, or sidebars that aren't backed by real functionality.
