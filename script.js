function learnMore() {
    alert("Thank you for your interest! More information coming soon.");
}



//let num1 = prompt("Enter your first digit")
//num1 = parseInt

//let num2 = prompt("Enter your second digit")
//num2 = parseInt

//if (num1>num2){
    //console.log(num1 + "is greater than" + num2)
//}else if (num1==num2){
    //console.log(num1 + "and" + num2 + "are equal to each other")
//}else{
    //console.log(num1 + "is greater than" + num2)
//}
let age = prompt("Enter your Digit: ")
age = parseInt

if (age == 100){
    document.write("You are a century years old")
}else if (age >= 18){
    document.write("You are an adult!")
}else if (age < 0){
    console.log("You haven't been born yet!")
}else{
    document.write("You are a child")
}