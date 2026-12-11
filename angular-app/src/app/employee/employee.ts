import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // empID = 1;
  // empName = "Rahul";
  // salary = 75000;
  // designation = "Software Architect";
  // experience = 18;
  // isDisabled =true;
  // website = 'https://angular.dev';

  //one way data binding -- interpolation
  // salary = 50000;
  // private readonly initialSalary = 50000;

  // increaseSalary() {
  //   this.salary += 5000;
  // }

  // decreaseSalary() {
  //   this.salary -= 5000;
  // }

  // ResetSalary() {
  //   this.salary = this.initialSalary;
  // }

  //two way data binding -- using ngModel
  empID = 101;
  empName = "Rahul Sharma";
  designation = "Software Architect";
  experience = 18;
  salary = 85000;
  dept = "IT";

  //after getting data from front end, we call an api logic to update details
  updateEmpData(){
    console.log("Employee details updated succesfully!")
  }
}
