let arr=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let first=0;
let last=arr.length-1;
for(let i=0; i<arr.length; i++){
    if(first>=last){
        break;
    }
    let temp=arr[first];
    arr[first]=arr[last];
    arr[last]=temp;
    first++;
    last--;
}
console.log(arr);