//Primitive:
//7 types:
/*
Primitive:

    String, Number, Boolean, null, Undefined, Symbol, BigInt, 
     
    7 TYPES

    Number include both int and floating values

    Symbol: 
*/
    const id = Symbol('123')
    const anotherId= Symbol('123')
    console.log(id===anotherId);
    //BigInt
    const bigNumber= 424444344444434n
/*

->Reference type (non primitive) :
    
    Array, Objects, Functions

-> Js what type languade dynamic or static
    JavaScript is a dynamically typed language

*/
const heros = ["loki","thor","ironman"];
let myobj = {
    name: "doom",
    age:22,
}
const myfunc = function(){
    console.log("hello world!");
    
}
console.log(typeof myfunc);// function but in detail objectfunction
