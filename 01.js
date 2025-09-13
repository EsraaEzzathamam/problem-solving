// TODO: Write JS Program to check two number and return true if one of them = 100 or the some of them = 100

//get numbers x, y
//if x === 100 or y === 100 => True
// if x + y = 100 => True

const is100 = (x, y) => {
  return x === 100 || y === 100 || x + y === 100 ? true : false;
};
console.log(is100(10 + 20));
console.log(is100(100));
console.log(is100(10 + 90));
