# Unit Converter Web Application

A simple, clean, and powerful unit converter built with Next.js 16 and JavaScript. Convert between various measurements including length, weight, volume, temperature, area, speed, energy, and pressure.

## 🎯 Features

- ✅ **Multiple Conversion Categories**: Length, Weight, Volume, Temperature, Area, Speed, Energy, Pressure, and Time
- ✅ **100+ Conversion Entries**: Comprehensive data for various unit conversions
- ✅ **Bidirectional Conversion**: Use the Swap button to reverse unit conversion instantly
- ✅ **Simple & Clean UI**: Minimalist design with excellent user experience
- ✅ **Input Validation**: Handles empty inputs and invalid numbers gracefully
- ✅ **Error Handling**: Clear error messages for unsupported conversions
- ✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ✅ **Copy to Clipboard**: One-click copy of conversion results
- ✅ **Keyboard Support**: Press Enter to convert instantly

## 🛠️ Tech Stack

- **Framework**: Next.js 16.2.4
- **Language**: JavaScript (No TypeScript)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data**: Local JSON file (no database required)
- **Deployment**: Ready for Vercel deployment

## 📁 Project Structure

```
├── app/
│   ├── page.jsx          # Home page (main entry point)
│   ├── layout.jsx        # Root layout with metadata
│   └── globals.css       # Global styles
│
├── components/
│   ├── Navbar.jsx        # Navigation bar with branding
│   ├── Converter.jsx     # Main converter component
│   └── ResultDisplay.jsx # Result display with copy button
│
├── data/
│   └── conversions.json  # 100 unit conversion entries
│
├── utils/
│   └── convertUnits.js   # Conversion utility functions
│
├── public/              # Static assets
├── package.json         # Project dependencies
└── next.config.mjs      # Next.js configuration
```

## 🚀 Getting Started

### Installation

1. **Clone or extract the project**
```bash
cd unit-converter
```

2. **Install dependencies**
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. **Run development server**
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. **Open in browser**
```
http://localhost:3000
```

## 📖 How to Use

1. **Select Category**: Choose a conversion category (Length, Weight, Volume, etc.)
2. **Enter Value**: Input the numeric value you want to convert
3. **Select Units**: 
   - Choose the "From Unit" (source unit)
   - Choose the "To Unit" (target unit)
4. **Convert**: Click the "Convert" button or press Enter
5. **View Result**: The conversion result displays instantly
6. **Swap Units**: Click "Swap" to reverse the conversion
7. **Copy Result**: Click "Copy Result" to copy the converted value to clipboard

## 📊 Supported Conversions

### Length
- Kilometer ↔ Miles
- Meter ↔ Centimeter
- Inch ↔ Centimeter
- Foot ↔ Meter
- Yard ↔ Meter
- And more...

### Weight
- Kilogram ↔ Grams
- Pound ↔ Kilogram
- Ounce ↔ Grams
- Stone ↔ Kilogram
- Ton ↔ Kilogram
- And more...

### Volume
- Liters ↔ Milliliters
- Gallon ↔ Liters
- Cup ↔ Milliliters
- Tablespoon ↔ Milliliters
- Teaspoon ↔ Milliliters
- And more...

### Temperature
- Celsius ↔ Fahrenheit
- Celsius ↔ Kelvin
- Fahrenheit ↔ Celsius
- Kelvin ↔ Celsius

### Area
- Square Kilometer ↔ Square Meter
- Hectare ↔ Square Meter
- Acre ↔ Square Meter

### Speed
- Kilometers/Hour ↔ Meters/Second
- Miles/Hour ↔ Kilometers/Hour
- Knot ↔ Kilometers/Hour

### Energy
- Joule ↔ Calorie
- KWh ↔ Joule

### Pressure
- Pascal ↔ Bar
- PSI ↔ Bar
- ATM ↔ Pascal

### Time
- Hour ↔ Minute
- Minute ↔ Second
- Day ↔ Hour

## 🎨 Design Features

- **Gradient Background**: Subtle gradient background for visual appeal
- **Card-based Layout**: Clean card design with shadow effects
- **Color Coded Feedback**: 
  - Green for successful conversions
  - Red for errors
  - Blue for primary actions
- **Responsive Typography**: Readable on all screen sizes
- **Smooth Transitions**: Hover effects and transitions for better UX
- **Icon Support**: Lucide React icons for visual guidance

## 🔧 Code Architecture

### Converter Component (`Converter.jsx`)
- Main logic for handling conversions
- State management for all conversion operations
- Category, unit, and value management
- Error handling and validation

### Conversion Utilities (`convertUnits.js`)
- `convertValue()`: Performs the conversion calculation
- `findConversion()`: Finds conversion between two units
- `getCategories()`: Retrieves all available categories
- `getFromUnitsByCategory()`: Gets source units for a category
- `getToUnits()`: Gets available target units
- `formatResult()`: Formats result for display

### JSON Data (`conversions.json`)
- 100 unit conversion entries
- Organized by category
- Each entry contains:
  - `id`: Unique identifier
  - `category`: Conversion category
  - `from`: Source unit
  - `to`: Target unit
  - `factor`: Conversion factor (or formula for temperature)

## 🧪 Validation & Error Handling

- **Empty Input**: Prompts user to enter a numeric value
- **Invalid Number**: Detects and prevents non-numeric inputs
- **Negative Values**: Prevents conversion of negative values (except temperature)
- **Missing Units**: Requires both units to be selected
- **Unsupported Conversion**: Shows error if conversion is not available
- **Temperature Formulas**: Special handling for Celsius ↔ Fahrenheit conversions

## 📱 Responsive Design

- **Mobile First Approach**: Optimized for mobile devices
- **Tablet Support**: Scales perfectly on tablet screens
- **Desktop Experience**: Full-featured layout on large screens
- **Touch Friendly**: Large buttons and inputs for easy touch interaction

## 🚀 Production Build

To create a production build:

```bash
npm run build
npm run start
```

## 📦 Deployment

This project is ready to deploy on Vercel:

```bash
# Using Vercel CLI
vercel

# Or connect GitHub repository to Vercel dashboard
```

## 💡 Key Features Explanation

### Swap Button
The swap button instantly reverses the conversion:
- If converting 100 meters to centimeters
- Clicking swap converts centimeters to meters
- Input values are NOT affected

### Copy to Clipboard
- Automatically copies the converted value
- Shows "Copied!" feedback for 2 seconds
- Makes it easy to use results elsewhere

### Category Selection
- Automatically updates available units
- Resets result and error messages
- Prevents invalid conversions

### Keyboard Support
- Press Enter in the input field to convert
- Makes the app faster to use

## 🎓 Learning Path

This project is ideal for learning:
1. **React Hooks**: useState, useEffect
2. **Next.js Concepts**: Pages, layouts, metadata
3. **Form Handling**: Input validation, select menus
4. **Data Management**: JSON data, utility functions
5. **Component Design**: Reusable components
6. **Error Handling**: User-friendly error messages
7. **Responsive Design**: Mobile-first Tailwind CSS

## 🤝 Contributing

Feel free to:
- Add new conversion categories
- Improve UI/UX
- Fix bugs
- Add more conversions to the JSON file
- Optimize performance

## 📝 Notes for Interview/Viva

- **Beginner Friendly**: Simple code structure, easy to understand
- **Best Practices**: Follows React and Next.js conventions
- **Component Reusability**: Modular component design
- **Data Organization**: Clean JSON data structure
- **Error Handling**: Comprehensive validation
- **Responsive Design**: Mobile-first approach
- **User Experience**: Intuitive and easy to use

## 📄 License

This project is free to use and modify.

---

**Built with ❤️ using Next.js 16 and Tailwind CSS**
