
/**
 * addCommas - Converts a number into a string formatted with commas
 * @param {number} num - The number to format
 * @returns {string} - The formatted string with commas
 * 
 * Examples:
 *   addCommas(1234) => "1,234"
 *   addCommas(1000000) => "1,000,000"
 *   addCommas(-5678) => "-5,678"
 *   addCommas(12345.678) => "12,345.678"
 */
function addCommas(num) {
  // Convert number to string
  let numStr = num.toString();
  
  // Check if number is negative
  const isNegative = numStr[0] === '-';
  
  // Remove negative sign if present (we'll add it back later)
  if (isNegative) {
    numStr = numStr.slice(1);
  }
  
  // Split by decimal point to handle decimal numbers
  const parts = numStr.split('.');
  let integerPart = parts[0];
  const decimalPart = parts[1];
  
  // Add commas to the integer part
  // Work backwards through the string, adding commas every 3 digits
  let result = '';
  let count = 0;
  
  for (let i = integerPart.length - 1; i >= 0; i--) {
    if (count === 3) {
      result = ',' + result;
      count = 0;
    }
    result = integerPart[i] + result;
    count++;
  }
  
  // Add decimal part back if it exists
  if (decimalPart) {
    result += '.' + decimalPart;
  }
  
  // Add negative sign back if needed
  if (isNegative) {
    result = '-' + result;
  }
  
  return result;
}

module.exports = addCommas;