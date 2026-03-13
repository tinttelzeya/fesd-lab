import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher',
  standalone: true,
  templateUrl: './teacher.html'
})
export class Teacher {

  constructor(private router:Router){}

  goStudent(){
    this.router.navigate(['/student']);
  }

  logout(){
    localStorage.removeItem("user");
    this.router.navigate(['/login']);
  }

}