//my first JS app
var salary =50000;
if (true){
    var salary = 80000; //var is the only keyword that can be redeclared
    console.log("Inside block: ", salary);
}
console.log("Outside block: ", salary); //var if re-declared changes the one existing as a global variable.

//a local declaration of a var can change the global declaration
//50000 -> 80000 everywhere