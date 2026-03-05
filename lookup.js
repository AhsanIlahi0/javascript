function phoneticlookup(val) {
    let lookup = {
        "alpha": "Adams",
        "bravo": "Boston",
        "charlie": "Chicago",
        "delta": "Denver",
        "echo": "Easy",
        "foxtrot": "Frank"
    }
    if (lookup.hasOwnProperty(val)) {
        return val + ": " + lookup[val];
    }
    else {
        return val + " Not Found";
    }
    // return lookup[val];
};
console.log(phoneticlookup("charlie"))
console.log(phoneticlookup("charli"))