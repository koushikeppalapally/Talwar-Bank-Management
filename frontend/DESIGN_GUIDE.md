# 🎨 UI/UX Design Guide - Talwar Bank Management System

## Color Palette

### Primary Colors
```
Orange Gradient Header:
- Light Orange: #fbbf24 (orange-400)
- Lighter Orange: #f9d95f (orange-300)

Professional Grey:
- Dark Background: #374151 (gray-700)
- Sidebar Dark: #1f2937 (gray-800)
- Text Grey: #4b5563 (gray-600)
```

### Secondary Colors
```
Success: #10b981 (green-500)
Warning: #ef4444 (red-600)
Info: #3b82f6 (blue-500)
Pending: #f87171 (red-400)
```

### Card Styling
```
Background: white with bg-opacity-95
Border: 1px solid gray-200
Border-Left: 4px solid orange-400
Shadow: shadow-lg on hover
```

---

## Component Examples

### Header Navigation
```jsx
// Orange gradient bar with:
- Hamburger menu (left side)
- Logo + "Talwar Bank"
- Role indicator (Admin/Manager)
- User avatar (initials)
- Logout button (red)
```

### Sidebar Menu
```
Smooth Animation (translate-x):
- Closed: -translate-x-full
- Open: translate-x-0
- Duration: 300ms ease-in-out

Menu Items:
- Icon + Label + optional Badge
- Hover: bg-gray-700 + text-orange-400
- Active: bg-orange-500 + text-white
```

### Statistics Cards
```
Layout:
├─ Icon (large, low opacity)
├─ Label (small, gray-600)
├─ Value (4xl, bold, gray-900)
└─ Trend (xs, green/red, bold)

Hover Effect:
- Scale: unchanged
- Shadow: sm → xl
- Transition: 300ms
```

### Quick Action Buttons
```
Gradient Buttons:
- Orange to Orange-400
- Blue to Blue-400
- Purple to Purple-400
- Green to Green-400

On Hover:
- from-{color}-500 (darker shade)
- scale: 105%
- shadow: md → lg
```

### Action Buttons (Approve/Reject)
```
Approve Button:
- Background: bg-green-600
- Hover: bg-green-700
- Text: white, bold

Reject Button:
- Background: bg-red-600
- Hover: bg-red-700
- Text: white, bold

Both:
- Transform: hover:scale-105
- Cursor: pointer
```

---

## Animation Guide

### Sidebar Animation (Mobile)
```javascript
// When menu opened:
<div className={`
  transform transition-transform duration-300 ease-in-out
  ${isOpen ? 'translate-x-0' : '-translate-x-full'}
`}>

// Plus: Overlay fades in
<div className="bg-black bg-opacity-50 z-30"></div>
```

### Card Hover Effects
```css
/* Statistics Cards */
hover:shadow-xl         /* Shadow grows */
transition duration-300 /* Smooth animation */
border-l-4 border-orange-400

/* Feature Cards */
hover:bg-orange-50      /* Background color change */
hover:border-orange-400 /* Border highlight */
transform hover:-translate-y-1 /* Lift effect */
```

### Button Hover Effects
```css
/* Standard Buttons */
hover:scale-105         /* Slight zoom */
transform transition    /* Smooth animation */

/* Color Transitions */
hover:from-{color}-500  /* Darker gradient */
hover:to-{color}-400
```

---

## Layout Patterns

### Admin Dashboard Layout
```
┌─────────────────────────────────┐
│ Header (Sticky, orange)          │
├────────────┬────────────────────┤
│            │                    │
│ Sidebar    │ Main Content       │
│ (md:static │ (overflow-auto)    │
│  mobile:   │ - Welcome Section  │
│  fixed)    │ - Stats Grid (3x2) │
│            │ - Quick Actions    │
│            │ - System Status    │
│            │                    │
└────────────┴────────────────────┘
```

### Responsive Breakpoints
```
Mobile (< 768px):
- Sidebar: Fixed, hidden by default
- Hamburger: Visible
- Grid: 1 column
- Header: Compact

Tablet (768px - 1024px):
- Sidebar: Visible on left
- Grid: 2 columns
- Header: Normal

Desktop (> 1024px):
- Sidebar: Visible on left
- Grid: 3 columns
- Header: Full width
```

---

## Typography Hierarchy

### Page Titles
```
Size: text-3xl (30px)
Weight: font-bold (700)
Color: text-white
Margin: mb-2
```

### Section Titles
```
Size: text-2xl (24px)
Weight: font-bold (700)
Color: text-gray-900 (on cards)
Margin: mb-4 or mb-6
```

### Card Labels
```
Size: text-sm (14px)
Weight: font-semibold (600)
Color: text-gray-600
Margin: mb-2
```

### Status Text
```
Size: text-xs (12px)
Weight: font-medium (500)
Color: text-green-600 / text-red-600
```

---

## Interactive States

### Form Inputs
```
Default:
- Border: border-2 border-gray-200
- Focus: focus:ring-2 focus:ring-orange-500
- Cursor: cursor-pointer
- Hover: hover:border-orange-300

Error:
- Border: border-red-500
- Text: text-red-500
```

### Links
```
Default:
- Color: text-orange-600
- Cursor: cursor-pointer

Hover:
- Color: text-orange-700
- TextDecoration: hover:underline

Transition: duration-200
```

### Badges/Status
```
Success:
- Background: bg-green-100
- Text: text-green-700
- Font: font-semibold, text-xs

Warning:
- Background: bg-red-100
- Text: text-red-700

Pending:
- Background: bg-red-500
- Text: text-white
- Font-Weight: font-bold
- Size: text-xs
- Padding: px-2 py-1
- BorderRadius: rounded-full
```

---

## Spacing Convention

### Padding
```
Header: px-4 sm:px-6 lg:px-8
Cards: p-6 or p-8
Section: p-4 sm:p-6 lg:p-8
```

### Margins
```
Page sections: mb-8
Card groups: mb-8
Items in list: space-y-3 or space-y-4
Grid gaps: gap-6
```

### Border Radius
```
Header: no border-radius (rectangular)
Cards: rounded-lg (large radius)
Buttons: rounded-lg
Inputs: rounded-lg
Avatar: rounded-full
```

---

## Accessibility Features

### Color Contrast
- Orange text on grey background: ✓ AA standard
- White text on orange: ✓ AAA standard
- Dark grey text on white: ✓ AAA standard

### Focus States
- All buttons have :focus states
- Keyboard navigation supported
- Tab order is logical

### Semantic HTML
- Proper heading hierarchy
- Alt text for icons/emojis
- ARIA labels where needed

---

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers

---

## Performance Tips

1. **Animations**: Uses CSS transforms (GPU accelerated)
2. **Images**: Uses emojis instead of image files
3. **Shadows**: Minimal shadow DOM impact
4. **Transitions**: 200-300ms for smooth feel

---

## Customization Guide

### Change Primary Color (Orange → Blue)
1. Replace all `orange-{n}` with `blue-{n}`
2. Update sidebar active state
3. Update button gradients
4. Update focus rings

### Change Background Color (Grey → Custom)
1. Update main container: `bg-gray-700`
2. Update sidebar: `bg-gray-800`
3. Update overlay: `bg-black bg-opacity-50`

### Adjust Spacing
1. Grid gaps: `gap-6` (can be 4, 8, 10)
2. Section margins: `mb-8` (can be 6, 10, 12)
3. Padding: `p-6` or `p-8` (can be 4, 5, 7)

---

## Design Tokens Reference

```javascript
const designTokens = {
  colors: {
    primary: 'orange-400',
    primaryLight: 'orange-300',
    background: 'gray-700',
    sidebar: 'gray-800',
    card: 'white',
    text: 'gray-900',
    textMuted: 'gray-600'
  },
  spacing: {
    gutter: '6',
    section: '8',
    item: '3'
  },
  animation: {
    duration: '300ms',
    timing: 'ease-in-out'
  }
}
```

---

This design system ensures consistency across all admin and manager interfaces! 🎨
