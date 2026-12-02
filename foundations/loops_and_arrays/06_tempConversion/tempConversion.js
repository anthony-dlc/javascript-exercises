const convertToCelsius = function (f) {
  // °C = (°F − 32) × 5/9)
  let celsius = (f - 32) * (5 / 9);
  if (String(celsius).includes(".")) return +celsius.toFixed(1);
  return celsius;
};

const convertToFahrenheit = function (c) {
  // °F = (°C × 9/5) + 32)
  let fahrenheit = c * (9 / 5) + 32;
  if (String(fahrenheit).includes(".")) return +fahrenheit.toFixed(1);
  return fahrenheit;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
