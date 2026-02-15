# PWA Icons

Please create the following icon files for the PWA:

- `icon-192.png` - 192x192 pixels
- `icon-512.png` - 512x512 pixels

## Recommended Design:
- Blue gradient background (#0ea5e9 to #06b6d4)
- White dumbbell or fitness icon
- Rounded corners (40px radius for 192px icon, 80px for 512px)

You can use tools like:
- Figma, Canva, or Adobe Illustrator
- Online icon generators like https://www.pwabuilder.com/imageGenerator
- Or use the SVG template below

## SVG Template (resize to 192x192 or 512x512):

```svg
<svg width="192" height="192" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0ea5e9;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="192" height="192" fill="url(#grad1)" rx="40"/>
  <g transform="translate(96,96)">
    <rect x="-70" y="-30" width="25" height="60" fill="white" rx="5"/>
    <rect x="-45" y="-8" width="90" height="16" fill="white" rx="8"/>
    <rect x="45" y="-30" width="25" height="60" fill="white" rx="5"/>
    <path d="M -15,20 L 0,5 L 15,20 L 10,20 L 10,35 L -10,35 L -10,20 Z" 
          fill="white" opacity="0.8"/>
  </g>
</svg>
```

Convert SVG to PNG at appropriate sizes and place in this directory.
