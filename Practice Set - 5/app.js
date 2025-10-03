product={
    clothName:"Kurta Set",
    price:1500,
    size:"S",
    order:"Cash on delivery",
    payment:"Cash",
    rating:{
        stars:4.8,
        reviews:4500
    }
}

//  JSON (JavaScript Object Notation)
// Function JSON.stringify() and JSON.parse()

console.log(product);


// convert object to string
let str=JSON.stringify(product)
console.log(str)


// convert string to JSON(object)
console.log(JSON.parse(str))


//Local storage (to store in local storage)

// localStorage.setItem("item","Top-Jeans")
// localStorage.setItem("price", 1600)
// localStorage.setItem("size", "XS")

console.log(localStorage.getItem("item"));
console.log(localStorage.getItem("price"));


localStorage.removeItem("price") // It will remove item from local storage 
                                // if we want to access that particular item it will return null value

                                
// if we want to remove all items that are present in local storage then we will use localStorage.clear()

localStorage.clear()





