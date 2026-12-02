const removeFromArray = function (arr, ...argmts) {
  let otherArr = arr.filter((item) => !argmts.includes(item));
  return otherArr
};

// Do not edit below this line
module.exports = removeFromArray;
