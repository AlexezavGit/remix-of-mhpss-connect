# Architecture

- Use CylinderDial for global navigation on all viewport sizes, with a wider radius on desktop, so rotation and selection share one implementation.
- Wrap page content in PageCylinder, leaving the fixed navigation outside, so global section transitions rotate without moving the navigation; respect reduced-motion preferences.
- Local in-page navigation lives in SideRail (left edge rail on desktop, drawer on mobile), not in the top ring, so the ring stays one row plus the metrics strip.
- Choose infographics through the shared visualization rules and present them with VisualStory, so data sufficiency, evidence labels, executive takeaways and expert details stay consistent.
