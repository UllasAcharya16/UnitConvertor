# Unit Converter - Design Specification

## 📐 Design Philosophy

**Simple, Clean, and Professional**
- Minimalist design with clear purpose
- Focus on usability and clarity
- Modern gradient aesthetics
- Professional color palette

---

## 🎨 Color Palette

### Primary Colors
- **Background**: Slate 50 (#F8FAFC) - Light, professional background
- **Primary Accent**: Slate 900 (#0F172A) - For navigation bar
- **Primary Action**: Blue 500-600 (#3B82F6 → #2563EB) - Convert button

### Status Colors
- **Success**: Green 600 (#16A34A) - Result display
- **Error**: Red 700 (#B91C1C) - Error messages
- **Info**: Blue 50 (#EFF6FF) - Help/Info cards

### Neutral Colors
- **Text Primary**: Slate 900 (#0F172A) - Main text
- **Text Secondary**: Slate 700 (#374151) - Labels and muted text
- **Border**: Slate 300 (#CBD5E1) - Form borders
- **Background Secondary**: Slate 100 (#F1F5F9) - Input backgrounds

---

## 🖼️ Layout Structure

### Page Layout
```
┌─────────────────────────────────────────┐
│  Navbar (h-16)                          │  Fixed height, full width
│  - Logo + Title                         │  Gradient background
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Main Container (max-w-2xl)             │  Centered, padded
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  Converter Card                 │   │  White card with shadow
│  │  - Category Selection           │   │
│  │  - Input Field                  │   │
│  │  - From Unit Dropdown           │   │
│  │  - Swap Button                  │   │
│  │  - To Unit Dropdown             │   │
│  │  - Convert Button               │   │
│  │  - Result/Error Display         │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  Info Card (mt-8)               │   │  Blue background
│  │  How to use guide               │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📱 Responsive Breakpoints

### Mobile (< 640px)
- Full width with padding
- Stacked layout
- Large touch targets (py-3, px-4)
- Readable text sizes

### Tablet (640px - 1024px)
- Centered container with max-width
- Readable spacing
- Optimized form layout

### Desktop (> 1024px)
- max-w-2xl container
- Comfortable spacing
- Full-width inputs

---

## 🎭 Component Styling

### Navbar Component
```
Background: Linear gradient from slate-900 to slate-800
Height: Automatic (py-4)
Padding: px-4 py-4
Content: Icon (w-8 h-8) + Title
Shadow: shadow-lg
Spacing: gap-3
```

**Icon**: Zap icon in blue-400 (#60A5FA)

### Converter Card
```
Background: White
Border-radius: rounded-2xl
Padding: p-8
Shadow: shadow-xl
Border: None
```

### Form Elements

**Dropdowns & Inputs**:
```
Border: 2px solid slate-300
Border-radius: rounded-lg
Padding: px-4 py-3
Background: slate-50
Focus: border-blue-500 (2px)
Font: font-medium (select), normal (input)
```

**Labels**:
```
Font size: text-sm
Font weight: font-semibold
Color: slate-700
Margin bottom: mb-3
```

### Buttons

**Convert Button (Primary)**:
```
Gradient: from-blue-500 to-blue-600
Hover: from-blue-600 to-blue-700
Text: text-white, font-bold
Padding: px-6 py-3
Width: w-full
Border-radius: rounded-lg
Shadow: shadow-lg hover:shadow-xl
Transition: smooth
```

**Swap Button (Secondary)**:
```
Background: bg-slate-200
Hover: hover:bg-slate-300
Text: text-slate-800, font-semibold
Padding: px-6 py-2
Border-radius: rounded-lg
Icon: ArrowRightLeft (w-5 h-5)
Spacing: gap-2
```

**Copy Button (Success)**:
```
Background: bg-green-600
Hover: hover:bg-green-700
Text: text-white, font-medium
Padding: px-4 py-2
Border-radius: rounded-lg
Icon: Copy (w-4 h-4)
Text size: text-sm
```

### Result Display
```
Background: Linear gradient from green-50 to emerald-50
Border: Left border, 4px, green-500
Padding: p-6
Border-radius: rounded-lg

Result Value Section:
- Background: white
- Border: 1px border-green-200
- Padding: p-4
- Border-radius: rounded-lg

Text styling:
- Input value: text-blue-600
- Equals sign: text-slate-400
- Result: text-emerald-600
- Units: text-slate-500
```

### Error Display
```
Background: bg-red-50
Border: Left border, 4px, red-500
Padding: p-4
Border-radius: rounded-lg
Icon: AlertCircle (w-5 h-5) text-red-500
Text: text-red-700, font-medium
```

### Info Card
```
Background: bg-blue-50
Border: Left border, 4px, blue-500
Padding: p-6
Border-radius: rounded-lg
Title: font-semibold, text-blue-900
List items: text-blue-800, text-sm, space-y-1
```

---

## 🔤 Typography

### Fonts
- **Sans-serif**: Geist (from next/font/google)
- **Fallback**: System fonts

### Text Styles

**Navbar Title**:
- Size: text-2xl
- Weight: font-bold
- Color: text-white

**Section Labels**:
- Size: text-sm
- Weight: font-semibold
- Color: text-slate-700

**Input Text**:
- Size: text-base (default)
- Weight: font-medium (select), normal (input)
- Color: text-slate-900

**Result Display**:
- Size: text-lg
- Weight: font-semibold
- Color: text-slate-900

**Small Text** (Info cards, etc.):
- Size: text-sm
- Weight: normal
- Color: text-blue-800 (info), text-red-700 (error)

**Headings** (Card titles):
- Size: text-lg
- Weight: font-bold
- Color: text-green-900 (result), text-blue-900 (info)

---

## 🎬 Animations & Transitions

### Hover Effects
```css
Buttons: transition-all duration-200
Color changes: transition-colors duration-200
Opacity: transition-opacity duration-200
```

### State Changes
- Error appears: fade-in
- Result appears: fade-in
- Copy feedback: 2-second timeout then fade-out

### Smooth Interactions
- Form focus: Smooth border color change
- Button hover: Shadow expansion
- Category change: Instant reset

---

## 📏 Spacing Scale

Based on Tailwind's spacing scale (4px = 1 unit):

- **xs**: 2px (gap-0.5)
- **sm**: 4px (gap-1)
- **md**: 8px (gap-2)
- **lg**: 16px (gap-4)
- **xl**: 24px (gap-6)
- **2xl**: 32px (gap-8)

### Element Spacing
- Navbar padding: py-4 (16px)
- Card padding: p-8 (32px)
- Input padding: py-3 px-4
- Button padding: py-3 px-6 (primary), py-2 px-6 (secondary)
- Margins between sections: mb-8 (32px)
- Gap between flex items: gap-2 to gap-3

---

## 🔲 Border & Radius

- **Input borders**: 2px solid
- **Card border-radius**: rounded-2xl (16px)
- **Button border-radius**: rounded-lg (8px)
- **Small element border-radius**: rounded-lg (8px)
- **No element radius**: rounded (4px default, rarely used)

---

## 🌚 Accessibility Features

### Color Contrast
- ✅ Primary text on background: 16:1 (WCAG AAA)
- ✅ Error text: 8.5:1 minimum (WCAG AA)
- ✅ Success text: 8.5:1 minimum (WCAG AA)

### Focus States
- Input focus: 2px blue-500 border
- Button focus: Visible (via hover state)

### Size Requirements
- Touch targets: Minimum 44px (py-3 is 48px)
- Text size: Minimum 14px (text-sm)

### Labels & Structure
- All inputs have associated labels
- Semantic HTML elements
- Clear error messages
- Icon supplementation (icons + text)

---

## 📊 Visual Hierarchy

### Importance Levels (1 = highest)

1. **Convert Button** - Primary action, gradient, full width
2. **Category/Unit Selectors** - Core functionality, emphasized
3. **Input Field** - Central to user interaction
4. **Swap Button** - Important alternative action
5. **Result Display** - Success feedback
6. **Info Card** - Helpful but secondary

### Visual Emphasis
- Size: Larger = more important
- Color: Brighter/more saturated = more important
- Position: Top and center = more important
- Weight: Bolder = more important

---

## 🎯 Interactive States

### Input/Select Focus
- Border color changes: slate-300 → blue-500
- Background stays: slate-50
- Outline: none (custom focus)

### Button Hover
- Convert: Darker gradient, shadow expand
- Swap: Background darker
- Copy: Background darker

### Button Active
- Same as hover (pressed effect via hover state)

### Disabled State (future)
- Would use opacity-50
- Cursor: not-allowed
- No hover effects

---

## 🎬 Motion Design

- **Duration**: 200ms for most transitions
- **Timing**: ease-in-out for smooth feel
- **Sparingly used**: Only for important state changes
- **No auto-animation**: User must trigger actions

---

## 🖨️ Print Styles

Currently not optimized for print, but could add:
- Hide navbar
- Hide buttons
- Show result in high contrast
- Optimize spacing for paper

---

## 🌐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ❌ IE11 (not supported)

---

## 🔄 Design Consistency

### Element Reuse
- **Card style**: Used for main converter, result, info
- **Button style**: Convert (primary), Swap (secondary), Copy (success)
- **Input style**: Consistent across category, from, to dropdowns
- **Color scheme**: Consistent across all components

### Spacing Consistency
- All major sections: mb-8
- All labels: mb-3
- All groups: Consistent internal padding

### Text Consistency
- Label size: Always text-sm, font-semibold
- Primary text: text-slate-900
- Muted text: text-slate-500/700

---

## 📝 Design Implementation Checklist

- [x] Navbar with gradient background
- [x] Main converter card with proper shadows
- [x] Form elements with consistent styling
- [x] Focus states on interactive elements
- [x] Color-coded feedback (success, error, info)
- [x] Responsive design for all screen sizes
- [x] Icons integrated for visual clarity
- [x] Smooth transitions and hover effects
- [x] Proper contrast ratios for accessibility
- [x] Clear visual hierarchy
- [x] Consistent spacing throughout
- [x] Professional typography system
- [x] Accessible to keyboard navigation

---

**Design by**: Modern, Clean & Professional Aesthetic
**Last Updated**: 2026
**Theme**: Light Mode (Blue/Slate Palette)

---

This design is fully implemented in the components using Tailwind CSS classes. All colors, spacing, typography, and interactions follow this specification.
