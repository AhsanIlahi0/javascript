//dont notation
let myobject={
    "name": "john", "age": "13", 
    
    "hobbies": ["football", "basketball", "tennis"],
    "address": {
        "city": "lahore", "country": "pakistan"
}
}
console.log(myobject.address.city);

//bracket notation
let myobject1={
    "name": "john", "age": "13", 
    "hobbies": ["football", "basketball", "tennis"],
    "address": {
        "city": "lahore", "country": "pakistan"
}
}
console.log(myobject1["address"]["city"]);

//VARIABLES
let myobject2={
    "name": "john", "age": "13",
    "hobbies": ["football", "basketball", "tennis"],
    "address": {
        "city": "lahore", "country": "pakistan"
    }
}
let a="address";
let b="city";
console.log(myobject2[a][b]);
