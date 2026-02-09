const cart = [{ name: "bananas", price: 1.2, quantity: 3 },
    { name: "apples", price: 0.8, quantity: 5 },
    { name: "oranges", price: 1.5, quantity: 9}    
];

const cart2 = [{ name: "bananas", price: 1.2, quantity: 1},
    { name: "apples", price: 0.8, quantity: 10 },
    { name: "oranges", price: 1.5, quantity: 3}    
];

function calculateTotal(cart){
    let total = 0;

    for(let item of cart ) { 
        let itemTotal = item.price * item.quantity;
      
       if  (item.quantity >= 5 ){
        itemTotal *= 0.9;
       } 
       total += itemTotal;}

    return(total.toFixed(2));
   
}
console.log("le total est de " + calculateTotal(cart) + " €");
console.log("le total est de " + calculateTotal(cart2) + " €");


