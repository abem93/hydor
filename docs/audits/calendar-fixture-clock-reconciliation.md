# Keep calendar row dates aligned with the generated browser clock

The0.162 full run fails the calendar row test because upstream now derives row dates from the real current month, while the fork already freezes that same generated browser to November2026. The combined fixture expects December rows in a November view. The test even verifies that its browser remains in November before querying the missing chips.

Derive both the generated month and browser timestamp from one fixed Date.UTC value. Preserve the November clock assertion, exact row/day check, click-through row page, persistence, gallery and timeline assertions. No calendar runtime, system clock or real data changes. Complete check and clean Linux acceptance remain required.
