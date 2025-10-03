// Create a variable multiply and assign a function to this variable that
//  multiplies two numbers. Call this method from the variable

let multiply = function(num1, num2){
    return num1*num2
}
// console.log(multiply(20,5));


// Create a function runTwice that takes a function as a parameter and then runs that method twice
let runMethod=function(){
    console.log("This will run at a time");  
}
let runTwice=printSomething=>{
    printSomething()
    printSomething()
}
runTwice(runMethod)


// Create a button which should grow double in size on clicking after 2 second

function buttonHander(){
    let buttonElement=document.querySelector('.my-button')
    buttonElement.classList.add('doubleSize')
}

// buttonElement.addEventListener(click, setTimeout(() => {
// }, 2000))



// Create a function that sums an array of numbers by using foreach loop**********************
let arr=[10,20,30,40,50]
let sum=0;
arr.forEach((item)=>{
    sum+=item;
})
// console.log(sum);

let sqaureOfNumbers=arr.map((num)=>{
    return num*num;
})
// console.log(sqaureOfNumbers);


