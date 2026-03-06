//Functions
function greet(){
    console.log("hello world")
}
greet()

//function with parameter
function greet1(name){
    console.log(`Hi ${name}`)
}
greet1("Akshaya")

function add(a,b){
    return a+b
}
const result=add(3,7)
console.log(result)

//Default argument
function greet2(name="cathy"){
    console.log(`Hi ${name}`);
}
greet2()        // Hi cathy
greet2("Mike")  //Hi Mike

//Rest operator
function add1(... args){
  console.log(args) 
}
add1(4,5,7)  //o/p - [ 4, 5, 7 ]

function add2(... args){
    console.log(args)
}
add2(3,4,5,6,7)
//IIFE - Immediately invoke functionn expression

(function greet3(){
    console.log("hi")
})()