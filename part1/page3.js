//primitive (value type)
let a=10 //Number
let name="Akshaya" //string
let flag=true //Boolean
let promoted=undefined //undefined
let section=null //Null type
let num=123456789 //BigInt

//non-primitive (reference type)
const student={
    name:"Harika",
    age:20
}
console.log(student)
const s1=student
console.log(s1)
student.age=21
console.log(s1)