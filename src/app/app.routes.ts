import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class Student {

  name:any;
  email:any;
  phone:any;

  students:any[] = [];

  addStudent(){

    const student = {
      name:this.name,
      email:this.email,
      phone:this.phone
    };

    this.students.push(student);

    this.name="";
    this.email="";
    this.phone="";
  }

  deleteStudent(i:number){
    this.students.splice(i,1);
  }

}