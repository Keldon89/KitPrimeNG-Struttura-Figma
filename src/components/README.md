# PrimeReact Component Kit

Complete UI component library based on PrimeReact v10.9.7 with Lara Light Blue theme.

## Installation

This kit is already included in your project. All dependencies are pre-installed.

## Usage

### Basic Setup

Wrap your app with the KitProvider:

```tsx
import { KitProvider } from './components/KitProvider';
import { Button, Card } from './components';

export default function App() {
  return (
    <KitProvider>
      <Card title="Hello World">
        <Button label="Click me" />
      </Card>
    </KitProvider>
  );
}
```

### Importing Components

All components are available from a single import:

```tsx
import { 
  Button, 
  InputText, 
  DataTable, 
  Column,
  Dialog,
  Toast 
} from './components';
```

## Component Categories

### Button
- `Button` - Standard button with multiple variants
- `SpeedDial` - Radial action menu
- `SplitButton` - Button with dropdown menu

### Form
- `InputText`, `InputNumber`, `InputTextarea` - Text inputs
- `Password` - Password input with strength indicator
- `Dropdown`, `MultiSelect`, `AutoComplete` - Selection components
- `Calendar` - Date picker
- `Checkbox`, `RadioButton`, `ToggleButton` - Boolean inputs
- `Slider`, `Knob` - Numeric inputs
- `Rating` - Star rating
- `ColorPicker` - Color selection
- `Editor` - Rich text editor
- And more...

### Data
- `DataTable` - Advanced data table with sorting, filtering, pagination
- `DataView` - Flexible data display
- `Tree`, `TreeTable` - Hierarchical data
- `Timeline` - Event timeline
- `OrganizationChart` - Org chart visualization
- `Paginator` - Pagination control
- `VirtualScroller` - Efficient large list rendering

### Panel
- `Card` - Content container
- `Panel`, `Fieldset` - Collapsible containers
- `Accordion`, `TabView` - Content organization
- `Toolbar` - Action bar
- `Splitter` - Resizable panels
- `Stepper` - Multi-step wizard
- `ScrollPanel` - Custom scrollable area

### Overlay
- `Dialog` - Modal dialog
- `ConfirmDialog`, `ConfirmPopup` - Confirmation prompts
- `Sidebar` - Side panel
- `OverlayPanel` - Floating panel
- `Tooltip` - Contextual help

### Menu
- `Menubar` - Horizontal menu
- `Menu`, `TieredMenu` - Vertical menus
- `ContextMenu` - Right-click menu
- `MegaMenu` - Multi-column menu
- `PanelMenu` - Accordion-style menu
- `TabMenu` - Tab navigation
- `BreadCrumb` - Navigation breadcrumb
- `Steps` - Step indicator
- `Dock` - macOS-style dock

### Messages
- `Toast` - Temporary notifications
- `Message` - Inline message
- `Messages` - Message list

### Media
- `Carousel` - Image carousel
- `Galleria` - Advanced image gallery
- `Image` - Image with preview

### Misc
- `Avatar` - User avatar
- `Badge` - Notification badge
- `Chip` - Compact element
- `Tag` - Label tag
- `ProgressBar`, `ProgressSpinner` - Loading indicators
- `Skeleton` - Content placeholder
- `BlockUI` - Block user interaction
- `ScrollTop` - Back to top button
- `Terminal` - Command terminal
- And more...

## Theme

The kit uses **Lara Light Blue** theme. Theme CSS is automatically imported.

## Styling

- Use Tailwind CSS for **layout only** (flex, grid, gap, padding, margin)
- Never override PrimeReact component internals with Tailwind
- Use PrimeReact's built-in props: `severity`, `size`, `outlined`, `text`, `raised`, etc.
- Use CSS variables for colors: `var(--primary-color)`, `var(--surface-border)`, etc.

## Examples

See `src/app/App.tsx` for a complete component catalog with live examples.

## Documentation

Full PrimeReact documentation: https://primereact.org

## License

This kit follows PrimeReact's MIT license.
