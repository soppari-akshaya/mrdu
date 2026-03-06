console.log("Hello World")

//variables
//let - reassign is allowed redeclaration is not allowed
let a=10
console.log(a)

//var - reassign is allowed redeclaration is  allowed
var b=20
console.log(b)

//let - reassign is not allowed redeclaration is not allowed
const c=30
console.log(c)

//Hoisting

//var
console.log(d)  //o/p: undefined
var d=40

//inside scenario will be 
//var d
// console.log(d)
// d=40

//let
console.log(e) //we get reference error 
let e=50    //TDZ = temporal dead zone

//inside scenario will be
//let e
// console.log(e)
// e=50

//same goes with const



