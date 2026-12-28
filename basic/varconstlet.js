const accountId= 144553
let accountEmail= "ranayudh@gmail.com" //let is block scope variable, it can be reassigned but cannot be redeclared in same scope.
var accountPassword= "123456" //
accountCity= "jaipur" //not good practice to declare variable without var, let or const. It will be treated as global variable.
let accountState;
//scope?
// accountId= 2
console.log(accountId);
accountEmail= "something@gmail.com"
accountPassword= "654321"
accountCity= "delhi"
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
/*
Prefer not to use var, beacuse of issue inblock scope and function scope. 
Use let and const instead of var.
*/