function wordblank(myNoun, myAdjectives, myVerb, myAdverb  ) {

    var result = "";
    result += "The " + myAdjectives + " " + myNoun + " " + myVerb + " to the store " + myAdverb;
    return result;
  }
console.log(wordblank("dog", "big", "ran", "quickly"));