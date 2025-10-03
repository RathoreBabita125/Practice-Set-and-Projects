// Create object to represent a product from Myntra
const myProduct={
    skinCare:"sunscreen cream",
    hairOil:"Onion oil",
    facewash:"Joy lemon facewash",
    bodyLoction:"Nivea"
}

console.log(myProduct);
console.log(myProduct.bodyLoction);

const product1=myProduct;
product1.facewash='Himalaya Face Wash'

console.log(myProduct);
console.log(product1);


console.log(myProduct.facewash);
console.log(product1.facewash);

console.log(myProduct['skinCare']);


// Given an object {message:'good job', status:'complete'} 
//use de-structuring to create two variable message status

const myMessage={
    message:"Good Job",
    status:"complete"
}

//destructure
let {message,status}=myMessage

console.log(message);
console.log(myMessage.message);




