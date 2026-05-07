# PrimeReact Component Kit

A complete, production-ready UI component library based on PrimeReact v10.9.7 with Lara Light Blue theme.

## 📦 What's Included

- **100+ PrimeReact Components** - All components re-exported for easy access
- **Lara Light Blue Theme** - Professional, modern design
- **TypeScript Support** - Full type definitions
- **Tailwind CSS Integration** - For layout and spacing
- **Custom Components** - Example components built on top of the kit
- **Complete Documentation** - Examples and usage guidelines

## 🚀 Quick Start

```tsx
import { KitProvider } from './components/KitProvider';
import { Button, Card, DataTable, Column } from './components';

export default function App() {
  return (
    <KitProvider>
      <Card title="My App">
        <Button label="Click me" icon="pi pi-check" />
      </Card>
    </KitProvider>
  );
}
```

## 📁 Project Structure

```
src/
├── components/
│   ├── index.ts              # Main exports - all PrimeReact components
│   ├── KitProvider.tsx       # Provider wrapper
│   ├── README.md             # Component documentation
│   ├── package.json          # Kit metadata
│   └── custom/               # Custom components
│       ├── StatCard.tsx      # Example: Stat card component
│       └── index.ts
├── app/
│   └── App.tsx              # Demo/catalog showing all components
└── styles/
    ├── index.css            # Theme imports
    └── tailwind.css         # Tailwind configuration
```

## 🎨 Component Categories

### Button (3 components)
Button, SpeedDial, SplitButton

### Form (27 components)
InputText, InputNumber, Dropdown, Calendar, Checkbox, RadioButton, Slider, Rating, Editor, and more...

### Data (11 components)
DataTable, DataView, Tree, TreeTable, Timeline, Paginator, VirtualScroller, and more...

### Panel (11 components)
Card, Panel, Accordion, TabView, Toolbar, Stepper, Splitter, and more...

### Overlay (6 components)
Dialog, ConfirmDialog, Sidebar, OverlayPanel, Tooltip, ConfirmPopup

### Menu (10 components)
Menubar, Menu, ContextMenu, MegaMenu, BreadCrumb, Steps, TabMenu, and more...

### Messages (3 components)
Toast, Message, Messages

### Media (3 components)
Carousel, Galleria, Image

### Misc (14 components)
Avatar, Badge, Chip, Tag, ProgressBar, Skeleton, Terminal, and more...

## 💡 Usage Examples

### Import Components

```tsx
// Single import
import { Button } from './components';

// Multiple imports
import { 
  Button, 
  InputText, 
  DataTable, 
  Column,
  Toast 
} from './components';
```

### Use Components

```tsx
import { Card, Button, InputText } from './components';

function MyForm() {
  return (
    <Card title="Login">
      <div className="flex flex-col gap-3">
        <InputText placeholder="Username" />
        <InputText placeholder="Password" type="password" />
        <Button label="Sign In" />
      </div>
    </Card>
  );
}
```

### Custom Components

Build your own components using the kit:

```tsx
import { StatCard } from './components/custom';

<StatCard 
  title="Total Sales"
  value="€45,231"
  change="+12%"
  severity="success"
  icon="pi pi-shopping-cart"
/>
```

## 🎯 Design Guidelines

### Styling Rules

1. **Use Tailwind for layout only** - flex, grid, gap, padding, margin
2. **Never override component internals** - Use PrimeReact props instead
3. **Use severity props** - `severity="success"`, `severity="danger"`, etc.
4. **Use size props** - `size="small"`, `size="large"`
5. **Use variant props** - `outlined`, `text`, `raised`, `rounded`

### Good Example ✅
```tsx
<Button 
  label="Submit" 
  severity="success" 
  outlined 
  className="mt-4"  // Only layout classes
/>
```

### Bad Example ❌
```tsx
<Button 
  label="Submit" 
  className="bg-green-500 text-white px-4 py-2"  // Don't override internals
/>
```

## 📚 Documentation

- **Component Catalog**: See `src/app/App.tsx` for live examples of all components
- **Kit Documentation**: See `src/components/README.md`
- **PrimeReact Docs**: https://primereact.org

## 🔧 Theme Configuration

The kit uses **Lara Light Blue** theme. Theme CSS is imported in `src/styles/index.css`:

```css
@import 'primereact/resources/themes/lara-light-blue/theme.css';
@import 'primeicons/primeicons.css';
```

## 📦 Publishing the Kit

To publish this kit as an NPM package:

1. Update `src/components/package.json` with your details
2. Build the components
3. Publish to NPM or your private registry

## 🤝 Contributing

This kit is designed to be extended. Add custom components in `src/components/custom/`.

## 📄 License

MIT - Based on PrimeReact (MIT License)

## 🔗 Links

- PrimeReact: https://primereact.org
- PrimeIcons: https://primereact.org/icons
- Tailwind CSS: https://tailwindcss.com
