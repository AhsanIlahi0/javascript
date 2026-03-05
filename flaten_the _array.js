let array=[[1,2], [3,4,5], [5,6]];
let new_arr=[];
// let count=0;
for(let i=0;i<array.length;i++){
    for(let j=0;j<array[i].length;j++){
        new_arr.push(array[i][j]);
    }
}
console.log(new_arr);