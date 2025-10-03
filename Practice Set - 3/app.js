
// Create a method to check given number is even or odd

function checkNumber(num){
    if(num%2==0){
        console.log(`The given number ${num} is even number`); 
    }
    else{
        console.log(`The given number ${num} is odd number`); 
    }
}
checkNumber(11);



// Create a method to find larger number from two number

function findLargerNumber(num1, num2){
    if(num1>num2){
        console.log(`The larger number is ${num1}`);     
    }
    else{
        console.log(`The larger number is ${num2}`);     
    }
}
findLargerNumber(500,10000);


//Create a method to convert celcius to fehrenheit
// F=C*(9/5)+32

function convertCelcius(Cel){
    return (Cel*(9/5)+32);
}

let fehrenheit=convertCelcius(32)
console.log(fehrenheit);
