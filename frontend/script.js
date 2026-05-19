let total = 0;

fetch("http://localhost:5000/products")

.then(response => response.json())

.then(data => {

let output = "";

data.forEach(product => {

output += `

<div class="card">

<img src="${product.image}">

<h2>${product.product_name}</h2>

<p>Category: ${product.category}</p>

<p>₹${product.price}</p>

<button onclick="addToCart('${product.product_name}',${product.price})">

Add to Cart

</button>

</div>

`;

});

document.getElementById("products").innerHTML = output;

});

function addToCart(product,price){

total += price;

alert(product + " Added to Cart");

document.getElementById("total").innerHTML =
"Cart Total: ₹" + total;

}