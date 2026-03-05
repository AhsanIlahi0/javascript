function checkSign(num) {
    return (num>0)? "positive": (num<0)? "negative":"zero";
}

console.log(checkSign(5));
console.log(checkSign(-3));
console.log(checkSign(0));