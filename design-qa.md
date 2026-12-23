# Gallery filters and footer

## Visual checks

The [reference image](/var/folders/21/99jgrhz55njfjd0f17qqlry40000gn/T/codex-clipboard-898d2737-396c-44a0-8000-366bc7d35543.png) shows the type and version menus in separate open states. The [comparison](/Users/null/.codex/visualizations/2026/12/22/01a29e27-2814-79c2-94f0-d77c99144d29/filter-comparison.jpg) places the reference above the matching Storybook examples. The supplied 1817 × 866 PNG has no specified CSS viewport or device scale. Its display width was normalized to 678 CSS pixels to compare the trigger widths. Each story used a 750 × 238 CSS pixel frame in a 1280 × 720 viewport at device scale factor 2. The focused comparison is a 720 × 622 pixel crop at one output pixel per CSS pixel.

Both menus open against the dark underline. The white panel has square corners and a light shadow. The active row has a gray background, and a check marks the selection on the right. The reference labels appear in the stories. The gallery retains its asset types and version numbers.

## Findings and retest

- A 178-pixel story frame triggered mobile spacing. The comparison uses wider frames with desktop spacing.
- Selecting “Three-view sheet” previously widened the menu by 4 pixels at a 320-pixel viewport. The panel now follows its trigger width and uses narrower horizontal padding on mobile. The [selected menu](/Users/null/.codex/visualizations/2026/12/22/01a29e27-2814-79c2-94f0-d77c99144d29/filter-mobile.jpg) shows a single line and an unobstructed check. The panel measures 149 CSS pixels and its trigger measures 149.17. The document width remains 320 pixels.
- The [desktop gallery](/Users/null/.codex/visualizations/2026/12/22/01a29e27-2814-79c2-94f0-d77c99144d29/filter-gallery.jpg) uses a 1167 × 954 CSS pixel viewport at device scale factor 2, captured at 1167 × 954 pixels. The wordmark and character heading both measure 39.68 CSS pixels and start 70 pixels from the left. Both footer lines align with the heading.
- The [mobile gallery](/Users/null/.codex/visualizations/2026/12/22/01a29e27-2814-79c2-94f0-d77c99144d29/gallery-footer-mobile.jpg) uses a 320 × 568 CSS pixel viewport at device scale factor 1. The full page measures 320 × 638 pixels and the menu capture measures 320 × 568 pixels. Both headings measure 27 CSS pixels. The 12-pixel gray project line and the credit start at the same 20-pixel inset. The Chinese footer story retains the English wordmark and project line and localizes the source credit.

## Interaction checks

Verified pointer hover, keyboard selection, Escape, changing filters, language switching and the opening and closing transitions. No Gallery console errors appeared during the checks.

final result: passed
