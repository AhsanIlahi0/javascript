const voxel = {x: 3.6, y: 7.4, z: 6.54};

const {x:a,y:b,z:c}=voxel;

console.log(a); // 3.6
console.log(b); // 7.4
console.log(c); // 6.54 

const weather = {
    today:25,
    tomorrow:30
};
function getTempOfTmrw(weather) {
    const {tomorrow:tempOfTomorrow}=weather;
    return tempOfTomorrow;
}
console.log(getTempOfTmrw(weather)); // 30

const weather2 = {
    today:{min:20, max:25},
    tomorrow:{min:28, max:32}
};
function getMaxOfTmrw(weather) {
    const {tomorrow:{max:maxOfTomorrow}}=weather;
    return maxOfTomorrow;
}
console.log(getMaxOfTmrw(weather2)); // 32  