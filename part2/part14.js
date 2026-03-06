const stock = [
    {name:"wipro",lastprice:200,currprice:250},
    {name:"deloite",lastprice:250,currprice:270},
    
];
function bestStock(obj){
    console.log(obj.lastprice);
    obj.growth=obj.currprice-obj.lastprice;
    obj.growthper=(obj.growth*100)/obj.lastprice;
    console.log(obj)

}
bestStock(stock[0])
bestStock(stock[1])