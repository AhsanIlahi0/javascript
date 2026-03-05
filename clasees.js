class person{
    constructor(name, age, city){
        this.name=name;
        this.age=age;
        this.city=city;
    }
    get greeting(){
        return `hello my name is ${this.name} and im ${this.age} years old and i live in ${this.city}`;
    }
}
const user1=new person('Alice', 30, 'New York');
const user2=new person('Bob', 25, 'Los Angeles');
const user3=new person('Charlie', 35, 'Chicago');
console.log(user1.greeting); // Output: "hello my name is Alice and im 30 years old and i live in New York"
console.log(user2.greeting); // Output: "hello my name is Bob and im 25 years old and i live in Los Angeles"
console.log(user3.greeting); // Output: "hello my name is Charlie and im 35 years old and i live in Chicago"
user1.email = "ahsan@example.com";
user1.sayEmail = function() {
  console.log(this.email);
};
user1.sayEmail(); // Output: "
// user2.sayEmail("askdhaksjd"); // Output: "undefined"

class book{
    constructor(title, author, year){
        this.title=title;
        this.author=author; 
        this.year=year;
    }
    get summary(){
        return `${this.title} was written by ${this.author} in ${this.year}`;
    }       
}
const book1=new book('The Great Gatsby', 'F. Scott Fitzgerald', 1925);
const book2=new book('To Kill a Mockingbird', 'Harper Lee', 1960);
const book3=new book('1984', 'George Orwell', 1949);
console.log(book1.summary);

class magazine extends book{
    constructor(title, author, year, month){
        super(title, author, year);
        this.month=month;
    }
    get magazineSummary(){
        return `${this.title} was written by ${this.author} in ${this.year} and it was published in ${this.month}`;
    }
}
const mag1=new magazine('Time', 'Various', 2020, 'January');
console.log(mag1.magazineSummary);