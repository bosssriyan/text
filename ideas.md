# Case Converter — Design Direction

## Ground-truth reference
The supplied screenshot is the visual specification. Preserve its light cyan canvas, centered narrow utility layout, white rounded editor surfaces, compact icon toolbar, and bold-text generator section. Do not introduce decorative imagery that competes with the functional text tool.

## Chosen Direction: Quiet Utility / Soft Workspace

### Design Movement
Soft utility UI with restrained neumorphic influence: an airy, low-contrast workspace that makes typing and transformation feel immediate.

### Core Principles
1. The text is the hero: controls stay compact and visually secondary.
2. Use gentle depth rather than heavy borders: white surfaces, soft shadows, and thin translucent separators.
3. Keep information density calm: clear hierarchy, generous editor height, and concise labels.
4. Every interaction should give quick, readable confirmation without visual noise.

### Color Philosophy
A pale aqua canvas (#dff9fb family) gives the tool a fresh, focused atmosphere without feeling clinical. Ink navy anchors readability, while a small set of warm accent colors differentiates transformation modes. White cards keep the workspace legible and familiar.

### Layout Paradigm
A centered single-column workspace with a controlled max width, ordered as title → main editor → transformation rail → bold generator. On small screens, the rail wraps into a tidy action matrix while the editor remains the dominant surface.

### Signature Elements
- Frosted-aqua page canvas with a very subtle grain/ambient wash.
- White editor cards with a 14px corner radius and low, soft shadow.
- Transformation labels paired with two-letter color markers (Sc, lc, UC, etc.).

### Interaction Philosophy
Actions are instant and reversible through the main editor. Buttons use small active compression and color lift on hover. Copy, share, download, clear, and settings provide accessible labels and toast confirmation.

### Animation
Use 160–220ms ease-out transitions for hover/press states and short fade/translate entrances for the toolbar. Do not animate typing or keyboard-driven transformations. Respect prefers-reduced-motion.

### Typography System
Use Plus Jakarta Sans for the interface and a heavier display weight for headings. The title is compact and bold; supporting copy is smaller and muted; editor and output fields use a relaxed 15px line-height for scanning.

### Brand Essence
A no-friction text cleanup bench for writers, students, and developers who need case changes without leaving their flow. Personality: crisp, helpful, quietly confident.

### Brand Voice
Headlines are direct and useful. CTAs describe the action rather than selling it. Microcopy stays calm and specific.

Example lines:
- "Paste your text and switch it to any case instantly."
- "Your words, formatted your way."

### Wordmark & Logo
Use a compact mark formed from two offset letter tiles—one uppercase block and one lowercase block—inside a rounded square. The mark should be recognizable without relying on a text wordmark.

### Signature Brand Color
Aqua mint #b8f0f2, used sparingly for focus rings and the page atmosphere so the brand feels ownable without overpowering the editor.

## Implementation reminders
- Keep all code comments and design reminders specific to the file being edited.
- Match the screenshot first; use generated assets only as subtle ambient texture or brand mark.
- Ask: does this choice reinforce or dilute the quiet utility workspace?
