const products=[
    {id:1,name:"product1",price:25},
    {id:2,name:"product2",price:50},
    {id:3,name:"product3",price:45}
]
let cart=[]
function displayProducts(){
    products.forEach((product)=>{
    console.log(product);
})
}


displayProducts();

// const price=products.map((product)=>product.price>40)
// console.log(price)

function addToCart(id){
    cart.push(products[id]) 

 }

function displayCart(){
    console.log("The products in the Cart:")
    cart.forEach((c1)=>{
        console.log(c1);
    })
}

 
addToCart(1)
displayCart()
