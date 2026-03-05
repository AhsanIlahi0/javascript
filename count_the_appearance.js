let array=[1,2,2,2,5,3,3,4,4,4,5,5,6,6,6,7,8,9,10];
let new_obj={};
for(let i=0;i<array.length;i++){
    if(new_obj[array[i]]){
        new_obj[array[i]]++;

    }
    else{
        new_obj[array[i]]=1;
    }

}
console.log(new_obj);