"use strict"
a=10
console.log(a)

//It throws an error that a is not defined

"use strict"
function add(a,a){
    console.log(a+a)
}
add(4,5) //10
//if we are using "use strict" it throws error saying that duplication is not allowed

// "use strict"
// let b=010
// console.log(b)
//it throws error octal literals are not allowedin strict mode