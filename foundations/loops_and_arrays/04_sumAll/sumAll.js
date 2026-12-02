const sumAll = function (iR, fR) {
  let total = 0;
  if (!Number.isInteger(iR) || !Number.isInteger(fR)) return "ERROR";
  if (iR < 0 || fR < 0) return "ERROR";
  if (iR < fR) {
    for (let i = iR; i <= fR; i++) {
      total += i;
    }
    return total;
  }
  for (let i = fR; i <= iR; i++) {
    total += i;
  }
  return total;
};

// Do not edit below this line
module.exports = sumAll;
