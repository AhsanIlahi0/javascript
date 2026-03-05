function freezeOBJ() {
    const MATH_CONSTANTS = {
        PI: 3.14
    };
    Object.freeze(MATH_CONSTANTS);
    try {
        MATH_CONSTANTS.PI = 99;
    }   catch(ex) {
        console.log(ex);
    }
}
