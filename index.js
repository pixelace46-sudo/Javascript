//rest operator example
function sum(...numbers){
    return numbers.map((num)=>num*2);
}
console.log(sum(1,2,3,4,5,6,7,8,9,10));



//spread operator example
const arr1=[1,2,3,4,5,6];
const finalarray=[...arr1,7,8,9,10];
console.log(finalarray);

//object destructuring
const car={
    name:"Hyndai",
    price:"5000000",
    model:"v3",
    launch_year:2015,
}

const {name,price}=car;
console.log("name of the car is:",name);
console.log("price of the car is:",price);

//array destructuring
const number=[10,20,30,40,50,60,70];
const [num1,num2,num3,...othernums]=number;
console.log('first number is:',num1);
console.log('second number is:',num2);
console.log('others number are:',othernums);

