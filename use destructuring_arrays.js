const source= [1, 2, 3, 4, 5];
const [, , ...arr] = source;
console.log(arr); // [3, 4, 5]
console.log(source); // [1, 2, 3, 4, 5]