const contacts = [
   {
    firstname: "Ahsan",
    lastname: "Khan",
    likes: ["coding", "chess", "music"],
    number: "03001234567"
  },

  {
    firstname: "Ali",
    lastname: "Ahmed",
    likes: ["gaming", "chess", "movies"],
    number: "03111234567"
  },

  {
    firstname: "Sara",
    lastname: "Malik",
    likes: ["reading", "traveling", "photography"],
    number: "03211234567"
  },

  {
    firstname: "Usman",
    lastname: "Raza",
    likes: ["gym", "technology", "cars"],
    number: "03331234567"
  },

  {
    firstname: "Hina",
    lastname: "Sheikh",
    likes: ["painting", "design", "music"],
    number: "03451234567"
  }
];

function lookupProfile(name,prop){
    for(let i=0;i<contacts.length;i++){
        if(contacts[i].firstname===name){
            return contacts[i][prop];
        }
    }
    return "No such contact";
}
console.log(lookupProfile("Ahsan", "likes"));