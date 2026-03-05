function chainIfElse() {
    let a = 10;
    if (a > 15) {
        console.log("a is greater than 15");
    } else if (a > 5) {
        console.log("a is greater than 5 but less than or equal to 15");
    } else {
        console.log("a is less than or equal to 5");
    }
}
chainIfElse();