import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Teacher } from './teacher/teacher';
import { Student } from './student/student';
import { authGuard } from './auth-guard';

export const routes: Routes = [

  { path: '', component: Login },

  { path: 'login', component: Login },

  { path: 'teacher', component: Teacher, canActivate:[authGuard] },

  { path: 'student', component: Student }

];