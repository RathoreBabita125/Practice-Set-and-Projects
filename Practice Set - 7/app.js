// Create an array of numbers [5,6]. Add 4 at the beginning 
// and 7 at end of the array


let arr = [5, 6]
arr.unshift(4)
arr.push(7)

// console.log(arr);


// Create a method to return an element at a particular position 
// of array 


let myArray = [10, 20, 30, 40, 50, 60, 70, 80]
function getElement(position, arr) {
    return arr[position-1];
}
// console.log(getElement(2, myArray));



// Create a copy array by using slice method
let copyMyArray = myArray.slice(0, myArray.length);
// console.log(copyMyArray);
// console.log(myArray);


// Create a while loop that exits after counting 5 prime numbers

function isPrime(n){
    for(let i=2;i<n;i++){
        if(n%i===0){
            return false;
        }
    }
    return true;
}

let n = 2;
let noOfPrime = 0
while (n) {
    // if(n==2) noOfPrime++;
    if (isPrime(n)){
        console.log(n);
        noOfPrime++;
        
        if(noOfPrime>=5){
            break;
        }
    }
    n++;
    

}

// Create a loop that prints number from 1 to 10 in reverse order
for(let num=10;num>=1;num--){
    // console.log(num);
}

// Using continue only print positive numbers from the given array [1,-6,5,7,-98]

let array = [1,-6,5,7,-98];
let idx=0;
while(idx<array.length){
    if(array[idx]<0){
        idx++;
        continue;
    }
    else{
        // console.log(array[idx]);
        
    }
    idx++;
}


// Using accumulator pattern concatenate all the string in the given
// array ['Knowledge Gate', 'Coding', 'Javascript', 'Course', 'React']


let content=['Knowledge Gate', 'Coding', 'Javascript', 'Course', 'React'];
// console.log(content.toString());

let result=''
for(let idx=0;idx<content.length;idx++){
    result+=content[idx]+" "
}
console.log(result);



