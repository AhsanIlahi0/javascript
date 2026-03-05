//print even number from 1 to 50
for (let i=1;i<=50;i++){
    if (i%2==0) {
        console.log(i);
    }
}

//fizz buzz
for(let i=1;i<=100;i++){
    if(i%3==0 && i%5==0){
        console.log("fizzbuzz");
    }else if(i%3==0){
        console.log("fizz");
    }

    else if(i%5==0){
        console.log("buzz");
    }
    else{
        console.log(i);
    }
}