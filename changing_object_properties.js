let myobject = {
    name: "John",
    age: 30,
    city: "New York"
  };
  myobject.age = 31; // Changing the age property
  console.log(myobject);

  //adding new property to the object
  myobject["color"] = "blue"; // Adding a new property
    console.log(myobject);
    //deleting a property from the object
    delete myobject.city; // Deleting the city property
    console.log(myobject);