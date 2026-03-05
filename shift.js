let array= [1, 2, 3, 4, 5];
//shift is neccessary before unshift because shift
//  removes the first element and unshift adds an element at the beginning of the array
array.shift();
array.unshift("new");
console.log(array);
// console.log(removedElement);