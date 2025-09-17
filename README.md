# Shimmer Generator - Figma Plugin

A Figma plugin that creates beautiful shimmer loading effects for your designs. Perfect for creating modern loading states, skeleton screens, and animated placeholders.

## Features

- **Interactive UI**: Beautiful, pixel-perfect interface with border radius slider and color selection
- **Customizable shimmer effects**: Choose from 4 predefined colors or adjust border radius (0-50px)
- **Real-time preview**: See your selections update instantly in the UI
- **Smart application**: Applies shimmer effects to selected frames and their child elements
- **Gradient overlays**: Creates realistic shimmer effects using gradient overlays with blend modes

## How to Use

1. **Select a frame** in your Figma design that you want to apply shimmer to
2. **Run the plugin** from the Plugins menu
3. **Adjust settings** in the plugin UI:
   - Use the border radius slider to set corner radius (0-50px)
   - Choose from 4 color options for the shimmer effect
4. **Click "Apply Shimmer to Selected"** to apply the effect
5. **View the result**: Your frame will have shimmer overlays applied with your chosen settings

## Installation

1. Copy the plugin files to your Figma plugins directory
2. In Figma, go to Plugins → Development → Import plugin from manifest
3. Select the `manifest.json` file from this directory
4. The plugin will be available in your Plugins menu

## UI Components

The plugin features a modern, pixel-perfect interface with:

- **Header**: Star icon with plugin title and description
- **Border Radius Section**: Interactive slider (0-50px) with real-time value display
- **Color Selection**: 4 color swatches with visual selection feedback
- **Apply Button**: Prominent action button with star icon

## Technical Details

- **Language**: TypeScript
- **API**: Figma Plugin API v1.0.0
- **UI Framework**: Pure HTML/CSS/JavaScript
- **Performance**: Optimized for smooth interactions and fast rendering
- **Compatibility**: Works with all Figma node types (frames, groups, shapes, text, etc.)

## File Structure

```
├── manifest.json    # Plugin configuration
├── code.ts         # Main plugin logic (TypeScript source)
├── code.js         # Compiled JavaScript (generated)
├── ui.html         # Plugin UI interface
├── package.json    # Dependencies and build scripts
├── tsconfig.json   # TypeScript configuration
└── README.md       # This file
```

## Development

To modify the plugin:

1. Edit `code.ts` for the main logic
2. Edit `ui.html` for the user interface
3. Run `npm run build` to compile TypeScript to JavaScript
4. Test in Figma by running the plugin

## Color Options

The plugin provides 4 predefined color options:
- **Light Grey** (#e5e5e5) - Default selection
- **White** (#ffffff) - Clean, minimal look
- **Dark Grey** (#4b5563) - Subtle contrast
- **Dark Blue-Grey** (#1f2937) - High contrast

## Requirements

- Node.js (for development)
- Figma desktop app
- TypeScript (for development)

## License

This plugin is provided as-is for educational and development purposes.