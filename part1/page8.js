//while loop with break and continue
let i=1
while(i<=5){
    console.log(i)
    i++
}
//o/p - 1 2 3 4 5
while(i<=5){
    console.log(i)
    if(i==3){
         break
    }
    i++
}
//o/p - 1 2 3 

while(i<=5){
    i++
    if(i==3){
        continue
    }
    console.log(i)
}
//o/p - 2 4 5 6
while(i<=5){
    i++
    if(i==3){
        break
    }
    console.log(i)
}
//o/p - 2