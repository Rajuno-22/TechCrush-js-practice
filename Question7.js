//Write a function formatName(firstName, lastName) that trims extra spaces from both inputs and returns the full name in this exact format: 'LASTNAME, Firstname'.

//Test: formatName('  esther  ', '  ogbu  ') should return 'OGBU, Esther'

function formatName(firstName, lastName){
    const trimmedFirst = firstName.trim().charAt(0).toUpperCase() + firstName.trim().slice(1).toLowerCase();
    
    const trimmedlast = lastName.trim().toUpperCase();
    
    return `${trimmedlast}, ${trimmedFirst}`;
    
}
console.log(formatName(" Rajuno ", " Upeh "));







