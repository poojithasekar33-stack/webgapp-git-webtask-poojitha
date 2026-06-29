// console.log("Hello")
// const name = "poojitha"
// let age = 18
// console.log("Hi, I am " + name + " my age is " + age + "!")

// const a = 12
// const b = 16
// console.log(a+b)
// console.log(a-b)



// let age = 16
// if (age >= 18) {
   // console.log("Eligible to vote")
// }else{
  //  console.log("Not eligible to vote")
// }



//const students = ["Poojitha", "Priya", "Divya"];

//let i = 0;

//while (students[i] !== undefined) {

  //  let count = 0;
    //let j = 0;

    //while (students[i][j] !== undefined) {
      //  count++;
        //j++;
    //}

   // console.log(students[i] + " = " + count);

   // i++;
//}
//function greet(name,greeting) {
  //  return `${greeting}, ${name}!`;
//}
//console.log(greet("Jack", "Hello"));

//const greet = function(name) {return name; };
//console.log(greet("Vijay"));

//const greet2 = (name, greeting = "Hello") => {
  //  return `${greeting} ${name}`;
//}
//console.log(greet2("Poojitha"));


//const greet2 = (name, greeting = "Hello") => {
  //  return `${greeting} ${name}`;
//}

//array
const studentName = ["Poojitha", "Priya", "Divya"];
const studentMarks = [85, 35, 72];
const studentDepartment = ["CSE", "IT", "ECE"];

//function
function studentResult(mark) {
    if (mark >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

//for loop
for (let i = 0; i < studentName.length; i++) {
    console.log("Name: " + studentName[i]);
    console.log("Mark: " + studentMarks[i]);
    console.log("Department: " + studentDepartment[i]);
    console.log("Result: " + studentResult(studentMarks[i]));
}
//while loop

let i = 0;
let passCount = 0;
let failCount = 0;

while (i < studentMarks.length) {
    if (studentMarks[i] >= 40) {
        passCount++;
    } else {
        failCount++;
    }

    i++;
}

console.log("Number of Pass:", passCount);
console.log("Number of Fail:", failCount);



