import conversions from '@/data/conversions.json';

/**
 * Find conversion data between two units
 * @param {string} fromUnit - The unit to convert from
 * @param {string} toUnit - The unit to convert to
 * @returns {Object|null} - The conversion object or null if not found
 */
export function findConversion(fromUnit, toUnit) {
  return conversions.find(
    conv => conv.from.toLowerCase() === fromUnit.toLowerCase() &&
            conv.to.toLowerCase() === toUnit.toLowerCase()
  );
}

/**
 * Get all unique "from" units for a category
 * @param {string} category - The conversion category (e.g., 'Length', 'Weight')
 * @returns {Array} - Array of unique "from" units
 */
export function getFromUnitsByCategory(category) {
  const units = new Set();
  conversions
    .filter(conv => conv.category === category)
    .forEach(conv => units.add(conv.from));
  return Array.from(units).sort();
}

/**
 * Get all available categories
 * @returns {Array} - Array of unique categories
 */
export function getCategories() {
  const categories = new Set();
  conversions.forEach(conv => categories.add(conv.category));
  return Array.from(categories).sort();
}

/**
 * Get all "to" units for a given "from" unit and category
 * @param {string} fromUnit - The source unit
 * @param {string} category - The conversion category
 * @returns {Array} - Array of available "to" units
 */
export function getToUnits(fromUnit, category) {
  const units = new Set();
  conversions
    .filter(conv => 
      conv.category === category && 
      conv.from.toLowerCase() === fromUnit.toLowerCase()
    )
    .forEach(conv => units.add(conv.to));
  return Array.from(units).sort();
}

/**
 * Perform the conversion calculation
 * @param {number} value - The value to convert
 * @param {string} fromUnit - The unit to convert from
 * @param {string} toUnit - The unit to convert to
 * @returns {Object} - { success: boolean, result: number|null, error: string|null }
 */
export function convertValue(value, fromUnit, toUnit) {
  // Validate input
  if (value === '' || value === null || value === undefined) {
    return {
      success: false,
      result: null,
      error: 'Please enter a numeric value'
    };
  }

  const numValue = parseFloat(value);
  if (isNaN(numValue)) {
    return {
      success: false,
      result: null,
      error: 'Invalid number. Please enter a valid numeric value'
    };
  }

  if (numValue < 0) {
    return {
      success: false,
      result: null,
      error: 'Negative values are not allowed'
    };
  }

  if (!fromUnit || !toUnit) {
    return {
      success: false,
      result: null,
      error: 'Please select both units'
    };
  }

  // Find conversion
  const conversion = findConversion(fromUnit, toUnit);

  if (!conversion) {
    return {
      success: false,
      result: null,
      error: `Conversion from ${fromUnit} to ${toUnit} is not available`
    };
  }

  // Handle temperature conversions (special case with formula)
  if (conversion.formula) {
    let result;
    try {
      const varName = fromUnit === 'celsius' || fromUnit === 'kelvin' ? 
        (fromUnit === 'celsius' ? 'c' : 'k') : 'f';
      
      // Replace variable in formula with actual value
      const formula = conversion.formula.replace(
        new RegExp(varName, 'g'), 
        `(${numValue})`
      );
      
      // eslint-disable-next-line no-eval
      result = eval(formula);
      
      return {
        success: true,
        result: parseFloat(result.toFixed(6)),
        error: null
      };
    } catch (err) {
      return {
        success: false,
        result: null,
        error: 'Conversion failed. Please check the values.'
      };
    }
  }

  // Standard conversion with factor
  if (conversion.factor === null) {
    return {
      success: false,
      result: null,
      error: 'Conversion data is incomplete'
    };
  }

  const result = numValue * conversion.factor;

  return {
    success: true,
    result: parseFloat(result.toFixed(6)),
    error: null
  };
}

/**
 * Format result for display
 * @param {number} result - The conversion result
 * @returns {string} - Formatted result string
 */
export function formatResult(result) {
  if (result === null || result === undefined) return '';
  
  // For very small or very large numbers, use scientific notation
  if (Math.abs(result) < 0.0001 && result !== 0) {
    return result.toExponential(6);
  }
  
  // For regular numbers, limit to 6 decimal places and remove trailing zeros
  return parseFloat(result.toFixed(6)).toString();
}
