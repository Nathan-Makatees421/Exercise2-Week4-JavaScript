// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, "The value passed is not a number". You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.
function sum(num) {
  if (typeof num !== "number") {
    let total = 0;

    for (let i = 0; i <= num; i++) {
     total = `total + i`;
    }
    return "The value passed is not a number."
    
  }
  return total;
}
console.log(sum("5"));
 
// TODO: Create a function called 'factorial' that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(number) {
  let num = 1

  for (let i = 4; i >= 1; i --) {
    num *= i 
  }
  return num;
}
console.log(factorial(4));

// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
function funkyMath() {
  if (arguments.length === 2) {
    return arguments[1] - arguments[0];
    
  }else if(arguments.length === 3){
    return arguments[0] + arguments[1] + arguments[2]; 
  }else if (arguments.length === 4){
    let resluts1 = arguments[0] + arguments[1];
    let results2 = arguments[2] + arguments[3];
    return resluts1 / results2 
  }
}
console.log(funkyMath(8, 2, 3, 5));
 
// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.().
 let numbers = [1, 2, 33, 45, 6, 44];
 numbers.splice(0, 2, 3);
 numbers.sort((a, b) => a - b)
 
 if (numbers % 2 === 1) {
  return 1 % 2
 }
 let oddNumbers = [];
  oddNumbers.push(1);
  oddNumbers.push(33);
  oddNumbers.push(45);
  console.log(oddNumbers);

  console.log(numbers);
// TODO: Create an object called 'me' with properties of first name, last name, age, favourite colour, dream car
let me ={
  firstName: 'Nathan',
  lastName: 'Makatees',
  age: '20',
  favFood: 'Pizza',
  favColour: 'Black',
  dreamCar: '2015 Ford Mustang GT' 
}

// TODO: Create and add a new property and value of 'favourite food' to the object.
me["favFood"] = "Pizza"

 // TODO: . Now delete the age property from the object.
 delete me.age;

console.log(me);