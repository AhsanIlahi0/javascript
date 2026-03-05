function square(a, b) {
    if (a <= 0 || b <= 0) {
        return "Error: Both a and b must be positive numbers.";
    }
    return parseInt(( Math.pow(Math.sqrt(a)+Math.sqrt(b), 2)));
}
console.log(square(2,2));