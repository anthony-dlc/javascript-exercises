const repeatString = function (strg, number) {
  let joined = [];
  if (number < 0) return "ERROR";
  for (let i = 1; i <= number; i++) {
    joined.push(strg);
  }
  return joined.join("");
};

// Do not edit below this line
module.exports = repeatString;
