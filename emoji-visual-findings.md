# Emoji toolbar verification

The desktop and mobile screenshots now show the seven case actions with visible emoji accents beside their color markers. The toolbar remains compact, and the labels stay readable without horizontal overflow. On mobile, the two-column action matrix wraps naturally and the dark secondary control remains below. Hover and press behavior is implemented in CSS with a small lift, emoji tilt/scale, focus ring, and reduced-motion fallback; screenshot capture does not simulate hover, so those states should be tested manually in the live preview.
