# MornGPT - React Frontend

A modern, responsive ChatGPT-style interface built with React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Mobile-First**: Optimized for touch interactions with proper safe area support
- **Modern UI**: Clean, ChatGPT-inspired interface with smooth animations
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Cross-Platform**: Consistent experience across iOS, Android, macOS, and Windows

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Responsive Design** with mobile-first approach

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx      # Left sidebar with navigation
│   ├── Header.tsx       # Top navigation bar
│   ├── ChatMain.tsx     # Main chat area
│   └── InputBar.tsx     # Message input and quick actions
├── App.tsx              # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## Features

### Layout
- **Sidebar**: Collapsible navigation with search and chat history
- **Header**: Logo, title, and user controls
- **Main Area**: Welcome screen with feature tips
- **Input Bar**: Message input with quick action buttons

### Responsive Behavior
- **Desktop**: Full sidebar visible, three-column layout
- **Tablet**: Sidebar can be toggled, adaptive layout
- **Mobile**: Drawer-style sidebar, optimized touch targets

### Mobile Optimizations
- Safe area support for iOS devices
- Touch-friendly button sizes (≥44px)
- Proper viewport handling for mobile browsers
- Hidden scrollbars with maintained scroll functionality

## Customization

The project uses a custom Tailwind configuration with:
- **Brand Colors**: Blue theme with custom color palette
- **Base Colors**: Neutral grays for backgrounds and text
- **Typography**: Inter font family for modern appearance
- **Shadows**: Soft shadow system for depth

## Browser Support

- **Desktop**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Chrome Mobile, Samsung Internet
- **Features**: CSS Grid, Flexbox, CSS Custom Properties

## Development

The project uses:
- **TypeScript** for type safety
- **ESLint** for code quality
- **Vite** for fast HMR and building
- **Tailwind CSS** for utility-first styling

## License

MIT License
