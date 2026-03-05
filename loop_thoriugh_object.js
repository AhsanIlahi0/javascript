const user = {
  name: "Ahsan",
  age: 22,
  city: "Rawalpindi"
};
for (let key in user) {
  console.log(key + ": " + user[key]);
}