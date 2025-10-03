// Display good morning, afternoon and goodnight based on current hour

let currentTime=new Date();

// console.log(currentTime.getHours());

let currentHours=currentTime.getHours();
let currentMinuts=currentTime.getMinutes();

let name="Bonny"

if(currentHours>=12 && currentMinuts>=1 && currentHours<=16){
    console.log("Good Afternoon, " +name);
}

else if(currentHours>=0 && currentMinuts>=1 && currentHours<=12){
    console.log("Good Morning " +name);
}

else if(currentHours>=16 && currentMinuts>=1 && currentHours<=20){
    console.log("Good Eveving " +name);
}

else{
    console.log("Good Night " +name);
    
}




// Add the name to the output too




//Create a Button which shows the number how many times it has been pressed
let button=document.querySelector('#buttonBTN');

let value=1;
localStorage.setItem('newValue', value)
function generateTimes(){
    // value=value+1;
    button.style.padding='5px 12px'
    if(value%2==0){
        button.style.backgroundColor='green'
    }
    else{
        button.style.backgroundColor='red'
    }
    button.innerHTML=`${value++}`
}





