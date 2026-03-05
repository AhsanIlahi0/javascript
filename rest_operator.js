const sum = function(...args) {
    return args.reduce((acc, val) => acc + val, 0);
};
console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(4, 5, 6, 7)); // Output: 22
