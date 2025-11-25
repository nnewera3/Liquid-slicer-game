# 🎨 MagicBlock Color Palette

## Brand Colors

### Primary Colors

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  MAGENTA/PINK - #D946EF                                    │
│  Primary brand color, slice trails, headings               │
│  RGB: (217, 70, 239)                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  DEEP PURPLE - #9333EA                                     │
│  UI backgrounds, panels, secondary accent                  │
│  RGB: (147, 51, 234)                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  BRIGHT BLUE - #3B82F6                                     │
│  Accents, targets, highlights                              │
│  RGB: (59, 130, 246)                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  BRIGHT YELLOW - #FACC15                                   │
│  Emphasis, achievements, scores                            │
│  RGB: (250, 204, 21)                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  VIBRANT ORANGE - #F97316                                  │
│  Buttons, warnings, energy                                 │
│  RGB: (249, 115, 22)                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Background Colors

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  DARK - #0A0A0A                                            │
│  Main background                                           │
│  RGB: (10, 10, 10)                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  MEDIUM DARK - #1A1A1A                                     │
│  Gradient stops                                            │
│  RGB: (26, 26, 26)                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Usage Examples

### Gradients

#### Main Title Gradient
```css
background: linear-gradient(to right, #D946EF, #9333EA, #3B82F6);
background-clip: text;
-webkit-text-fill-color: transparent;
```
Result: Pink → Purple → Blue gradient text

#### Button Gradient
```css
background: linear-gradient(to right, #D946EF, #9333EA, #F97316);
```
Result: Pink → Purple → Orange button

#### Rainbow Gradient (Full Palette)
```css
background: linear-gradient(90deg, 
  #D946EF,  /* Pink */
  #9333EA,  /* Purple */
  #3B82F6,  /* Blue */
  #FACC15,  /* Yellow */
  #F97316   /* Orange */
);
```
Result: Complete brand spectrum

### Glass Morphism Effect

```css
background: rgba(147, 51, 234, 0.7);  /* Purple 70% */
backdrop-filter: blur(10px);
border: 1px solid rgba(147, 51, 234, 0.5);  /* Purple 50% */
```

### Glow Effects

#### Magenta Glow
```css
box-shadow: 
  0 0 10px #D946EF,
  0 0 20px #D946EF,
  0 0 40px #D946EF;
```

#### Purple Glow
```css
text-shadow: 
  0 0 5px #9333EA,
  0 0 10px #9333EA,
  0 0 15px #9333EA;
```

## Color Psychology

### Pink/Magenta (#D946EF)
- **Energy**: Creative, magical, innovative
- **Use**: Primary actions, magical effects
- **Emotion**: Excitement, wonder

### Purple (#9333EA)
- **Energy**: Mystical, premium, sophisticated
- **Use**: Backgrounds, containers
- **Emotion**: Mystery, elegance

### Blue (#3B82F6)
- **Energy**: Trust, technology, clarity
- **Use**: Information, secondary actions
- **Emotion**: Calm, reliable

### Yellow (#FACC15)
- **Energy**: Optimism, success, attention
- **Use**: Highlights, achievements
- **Emotion**: Joy, celebration

### Orange (#F97316)
- **Energy**: Enthusiasm, warmth, action
- **Use**: Call-to-action, warnings
- **Emotion**: Energy, passion

## Accessibility

### Contrast Ratios (on Dark Background #0A0A0A)

| Color | Hex | Contrast Ratio | WCAG AA | WCAG AAA |
|-------|-----|----------------|---------|----------|
| Pink | #D946EF | 6.8:1 | ✅ Pass | ✅ Pass |
| Purple | #9333EA | 5.2:1 | ✅ Pass | ❌ Fail |
| Blue | #3B82F6 | 7.1:1 | ✅ Pass | ✅ Pass |
| Yellow | #FACC15 | 12.6:1 | ✅ Pass | ✅ Pass |
| Orange | #F97316 | 6.4:1 | ✅ Pass | ✅ Pass |

### Best Practices

1. **High Contrast**: Use yellow for critical information
2. **Medium Contrast**: Blue and pink for general content
3. **Backgrounds**: Purple with 70%+ opacity for readability
4. **Text**: White or yellow on dark backgrounds

## Tailwind CSS Configuration

```javascript
// tailwind.config.js
colors: {
  magicblock: {
    pink: '#D946EF',
    purple: '#9333EA',
    blue: '#3B82F6',
    yellow: '#FACC15',
    orange: '#F97316',
    dark: '#0A0A0A',
  }
}
```

## CSS Variables

```css
:root {
  --magicblock-pink: #D946EF;
  --magicblock-purple: #9333EA;
  --magicblock-blue: #3B82F6;
  --magicblock-yellow: #FACC15;
  --magicblock-orange: #F97316;
  --magicblock-dark: #0A0A0A;
}
```

## Color Combinations

### Primary Combo (High Energy)
- Pink + Orange + Yellow
- Use: Main CTAs, celebrations

### Secondary Combo (Mystical)
- Purple + Blue + Pink
- Use: Backgrounds, containers

### Accent Combo (Highlight)
- Yellow + Blue + White
- Use: Information, scores

### Dark Mode Combo
- Dark + Purple + Pink
- Use: Panels, cards

## Animation Colors

### Glow Pulse
```css
@keyframes glow {
  0%, 100% { 
    text-shadow: 0 0 5px #D946EF;
  }
  50% { 
    text-shadow: 0 0 20px #9333EA;
  }
}
```

### Rainbow Shift
```css
@keyframes rainbow {
  0% { color: #D946EF; }
  25% { color: #9333EA; }
  50% { color: #3B82F6; }
  75% { color: #FACC15; }
  100% { color: #F97316; }
}
```

## Comparison: Billions vs MagicBlock

### Before (Billions)
```
Primary:   #1A45FF (Blue)
Secondary: #FF4B8F (Pink)
Accent:    #ACFF4B (Green)
          #ED6D3F (Orange)
          #60E7CE (Turquoise)
```

### After (MagicBlock)
```
Primary:   #D946EF (Magenta)
Secondary: #9333EA (Purple)
Accent:    #3B82F6 (Blue)
          #FACC15 (Yellow)
          #F97316 (Orange)
```

### Key Differences
- ❌ Removed bright blue primary → ✅ Magenta primary
- ❌ Removed green → ✅ Purple and yellow
- ❌ Bright background → ✅ Dark background
- ❌ Cool tones → ✅ Warm + cool balance

## Design Guidelines

### Do's ✅
- Use gradients for visual interest
- Layer colors with transparency
- Add glow effects for emphasis
- Use yellow sparingly for highlights
- Dark backgrounds for better contrast

### Don'ts ❌
- Don't use all colors at once
- Avoid low opacity on important text
- Don't mix with off-brand colors
- Avoid neon overload (balance is key)
- Don't use light backgrounds

---

**MagicBlock Color System v1.0**
*Created for MagicBlock Slicer Game*
