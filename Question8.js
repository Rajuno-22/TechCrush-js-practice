//Write a function gradeScore(score) that returns a letter grade:
//• 70 to 100  →  'A'
//• 60 to 69    →  'B'
//• 50 to 59    →  'C'
//• 40 to 49    →  'D'
//• Below 40   →  'F'

//Test it with: 85, 62, 45, and 30.

//I choosed to initialise another variable called "grade" so i wouldn't be console logging after every line of if else statements 

const gradeScore = (score) => {
    let grade = 0;

    if(score >= 70 && score <= 100){
        grade = "A";
    } else if(score >= 60 && score <= 69){
        grade = "B";
    } else if(score >= 50 && score <= 59){
        grade = "C";
    } else if(score >= 40 && score <= 49){
        grade = "D";
    } else{
        grade = "F"
    };
    console.log(grade);
};

gradeScore(85);
gradeScore(62);
gradeScore(45);
gradeScore(30);












