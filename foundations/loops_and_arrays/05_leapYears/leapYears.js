const leapYears = function (year) {
  let four = year % 4 === 0;
  let fourHundred = year % 400 === 0;
  if (year.toString().endsWith("0")) {
    if (fourHundred) return true;
    return false;
  }
  if (four) return true;
  return false;
};

console.log(leapYears(100)); // false
console.log(leapYears(1996)); // true
console.log(leapYears(1997)); // false
console.log(leapYears(34992)); // true
console.log(leapYears(1900)); // false
console.log(leapYears(1600)); //true
console.log(leapYears(700)); //false

// Do not edit below this line
module.exports = leapYears;
