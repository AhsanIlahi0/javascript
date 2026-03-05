let myobject = [
    {
        name: "John",
        age: 30,
        city: "New York"
    },
    {   
        name: "Jane",
        age: 25,
        city: "Los Angeles"
    }
]
//adding new object to the array
// const updatedmyObject = [{name: "Doe", age: 35, city: "Chicago"}, ...myobject
const updatedmyobject=[{"name":"Doe", age:23, city:"Chicago"}, ...myobject]
// console.log(myobject[0].name);
// console.log(myobject[1].name);
// console.log(myobject[2].name);
console.log(updatedmyobject);