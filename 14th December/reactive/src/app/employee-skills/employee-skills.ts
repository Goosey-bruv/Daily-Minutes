import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-employee-skills',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './employee-skills.html',
  styleUrl: './employee-skills.css'
})
export class EmployeeSkills {

  employeeForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),

    skills: new FormArray([
      new FormControl('', Validators.required)
    ]),

    address: new FormArray([
      new FormControl('', Validators.required)
    ]),

    // FormArray holding nested FormGroups for Work Experience
    experiences: new FormArray([
      this.createExperienceGroup()
    ])
  });

  // Helper method to build one Experience FormGroup
  createExperienceGroup(): FormGroup {
    return new FormGroup({
      companyName: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      yearsOfExperience: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
      previousSalary: new FormControl<number | null>(null, [Validators.required, Validators.min(0)])
    });
  }

  // --- Skills Methods ---
  get skills() {
    return this.employeeForm.controls.skills;
  }

  addSkill() {
    this.skills.push(new FormControl('', Validators.required));
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  // --- Address Methods (Max 5) ---
  get addr() {
    return this.employeeForm.controls.address;
  }

  addAddr() {
    if (this.addr.length < 5) {
      this.addr.push(new FormControl('', Validators.required));
    }
  }

  removeAddr(index: number) {
    this.addr.removeAt(index);
  }

  // --- Work Experience Methods ---
  get experiences() {
    return this.employeeForm.controls.experiences;
  }

  addExperience() {
    this.experiences.push(this.createExperienceGroup());
  }

  removeExperience(index: number) {
    this.experiences.removeAt(index);
  }

  // Dynamically calculates total years of experience across all cards
  get totalYears(): number {
    return this.experiences.controls.reduce((sum, group) => {
      const years = Number(group.get('yearsOfExperience')?.value) || 0;
      return sum + years;
    }, 0);
  }

  // --- Form Submission ---
  submitForm() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
    }
  }
}