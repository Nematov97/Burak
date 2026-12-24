//TASK M

function getSquareNumber(arr: number[]) {
  return arr.map((ele) => {
    return {
      number: ele,
      square: ele * ele,
    };
  });
}
console.log(getSquareNumber([3, 4, 6]));

function getNameLength(arr: string[]) {
  return arr.map((ele) => {
    return {
      name: ele,
      length: ele.length,
    };
  });
}
console.log(getNameLength(["Neo"]));
