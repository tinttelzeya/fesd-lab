import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  username:any;
  password:any;

  constructor(private router:Router){}

  login(){

    if(this.username=="teacher" && this.password=="1234"){

      localStorage.setItem("user","teacher");

      alert("Login Success");

      this.router.navigate(['/teacher']);

    }else{

      alert("Login Failed");

    }

  }

}