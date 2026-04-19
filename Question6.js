//Create an object called myProfile with at least 4 properties: name, age, country, and hobby. Then write a function displayProfile(person) that logs a sentence describing the person using their properties.

const myProfile = {
    name: " Rajuno",
    age: 23,
    country: "Nigeria",
    hobbies: ["coding", "reading", "and hiking"]
}

const displayProfile = (person) => {
    console.log(`hi, my name is ${person.name},i am ${person.age} years old, from ${person.country}, and i love ${person.hobbies}`)
}
displayProfile(myProfile);

