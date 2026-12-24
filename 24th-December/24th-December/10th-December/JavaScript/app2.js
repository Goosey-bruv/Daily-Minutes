let salary = 50000; //global declaration
if (true){
    let salary =80000; //local declaration
    console.log("Inside block: ", salary); //let separates global from local values, hence both declarations are independent
    //prints 80000
}
console.log("Outside block: ", salary); //prints 50000