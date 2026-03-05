const increament = (function(){
    return function(num, step=1){
        return num+step;
    }
})();
console.log(increament(5)); // Output: 6
console.log(increament(5, 2)); // Output: 7