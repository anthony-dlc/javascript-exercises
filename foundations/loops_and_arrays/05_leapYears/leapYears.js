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

// Do not edit below this line
module.exports = leapYears;
