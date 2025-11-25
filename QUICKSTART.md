# 🎮 MagicBlock Slicer - Quick Start Guide

## ✨ What's New

This is a fully rebranded version of Billions Slicer, now featuring the **MagicBlock** brand identity with:

- 🎨 Vibrant rainbow color palette (Pink, Purple, Blue, Yellow, Orange)
- 🌙 Modern dark theme background
- 🧙 MagicBlock wizard hat logo
- 🌍 English language interface
- ✨ Enhanced visual effects with neon glow

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ (LTS recommended)
- pnpm (or npm/yarn)

### Quick Install

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser to http://localhost:5173
```

### Build for Production

```bash
# Create optimized production build
pnpm build

# Preview production build locally
pnpm preview
```

## 🎯 How to Play

### Getting Started
1. Click **"START GAME"** button
2. Hold left mouse button (or tap and hold on mobile)
3. Drag to create a slice trail
4. Slice the colored objects that appear

### Game Rules
- ✅ Each sliced object increases your score
- ❌ Missing 3 objects = Game Over
- 🔥 Build combos for bonus points
- ⏱️ Speed increases as you progress

### Controls
- **Desktop**: Click and drag mouse
- **Mobile**: Tap and drag finger
- **Pause**: Press `ESC` key
- **Restart**: Press `R` key
- **Sound**: Click speaker icon (top-right)

## 🎨 Color Scheme

### MagicBlock Brand Colors

| Color | Hex Code | Usage |
|-------|----------|-------|
| Magenta/Pink | `#D946EF` | Primary brand, slice trail |
| Deep Purple | `#9333EA` | Backgrounds, UI panels |
| Bright Blue | `#3B82F6` | Accents, targets |
| Bright Yellow | `#FACC15` | Highlights, emphasis |
| Vibrant Orange | `#F97316` | Buttons, warnings |
| Dark Background | `#0A0A0A` | Main background |

### Gradient Examples

```css
/* Button Gradient */
background: linear-gradient(90deg, #D946EF, #9333EA, #3B82F6, #FACC15, #F97316);

/* Purple Panel */
background: rgba(147, 51, 234, 0.7); /* MagicBlock Purple 70% */
border: 1px solid rgba(147, 51, 234, 0.5);
```

## 📁 Project Structure

```
magicblock-slicer/
├── 📄 index.html              # Main HTML entry point
├── 📄 package.json            # Dependencies & scripts
├── 📄 tailwind.config.js      # Tailwind + color configuration
├── 📄 vite.config.ts          # Vite build configuration
├── 📂 public/
│   └── 🖼️ magicblock-logo.png # Brand logo
└── 📂 src/
    ├── 📄 main.tsx            # React entry point
    ├── 📄 App.tsx             # Root component
    ├── 📄 App.css             # Global styles
    ├── 📄 index.css           # Tailwind imports
    ├── 📂 components/
    │   ├── MagicBlockSlicer.tsx  # Main game UI ⭐
    │   ├── ErrorBoundary.tsx     # Error handling
    │   ├── GameMenu.tsx          # Menu screen
    │   └── GameOver.tsx          # Game over screen
    └── 📂 game/
        ├── Game.ts            # Core game logic
        ├── Target.ts          # Target objects
        ├── Slicer.ts          # Slice mechanics
        ├── ParticleSystem.ts  # Visual effects
        ├── SoundManager.ts    # Audio system
        └── Utils.ts           # Helper functions
```

## 🛠️ Development

### Available Scripts

```bash
# Development server with hot reload
pnpm dev

# Type checking
pnpm run lint

# Production build
pnpm build

# Preview production build
pnpm preview
```

### Making Changes

#### Update Colors
Edit `tailwind.config.js` and `src/App.css`:

```javascript
// tailwind.config.js
magicblock: {
  pink: '#D946EF',
  purple: '#9333EA',
  // ... add your colors
}
```

#### Modify Game Mechanics
Edit files in `src/game/`:
- `Game.ts` - Game loop, scoring, state
- `Target.ts` - Object behavior, colors
- `Slicer.ts` - Slice detection, trail

## 🎮 Game Features

### Core Mechanics
- ✅ Real-time object slicing
- ✅ Physics-based movement
- ✅ Particle effects on slice
- ✅ Combo multiplier system
- ✅ Progressive difficulty
- ✅ Lives counter (3 lives)

### Visual Effects
- ✨ Glowing slice trail
- 💥 Explosion particles
- 🌈 Multi-color targets
- ✨ Smooth animations
- 📱 Responsive design

### Audio
- 🔊 Slice sound effects
- 🎵 Combo sounds
- 🎮 Game over sound
- 🔇 Toggle on/off

## 📱 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Common Issues

**Game won't load:**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Canvas rendering issues:**
- Ensure browser supports HTML5 Canvas
- Check console for errors
- Try different browser

**Sound not working:**
- Check browser autoplay policies
- Click speaker icon to enable
- Check device volume

## 📝 Customization Guide

### Change Logo
Replace `public/magicblock-logo.png` with your image:
- Recommended size: 256x256px
- Format: PNG with transparency
- Update references in components if needed

### Add New Colors
1. Update `tailwind.config.js`
2. Update `src/App.css` CSS variables
3. Update game color arrays in `Target.ts` and `ParticleSystem.ts`

### Modify Difficulty
Edit `src/game/Game.ts`:
```typescript
private readonly minSpawnDelay = 0.2; // Faster = harder
private readonly maxSpawnDelay = 1.2; // Slower = easier
private maxMisses: number = 3;         // Lives
```

## 🌟 Performance Tips

- Game optimized for 60 FPS
- Particle count limited to 500
- Canvas scaled for device pixel ratio
- Efficient collision detection

## 📄 License

Private project - All rights reserved

## 👤 Credits

- **Developer**: MiniMax Agent
- **Original Game**: Billions Slicer
- **Rebranded For**: MagicBlock
- **Date**: November 2025

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Check browser console for errors

---

**Enjoy playing MagicBlock Slicer! 🎮✨**
