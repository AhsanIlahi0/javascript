const stats = {
  max: 56.78,
  standard_deviation: 4.34,
  mean: 28.36,
  min: -0.78,
  median: 34.54,
  mode: 23.87
};
const half =(function(max,min){
    return (max+min)/2; 
});
console.log(stats); // stats is not changed
console.log(half(stats.max,stats.min)); // 28.015
