import { Component } from '@angular/core';
import { Aboutus } from '../aboutus/aboutus';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../student-service';
import { CommonModule } from '@angular/common';
import { User } from '../user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [FormsModule,CommonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  constructor(public std:StudentService,public router:Router){}
firstname=''
lastname=''
email=''
password=''
arrayuser:any[]=[]
msg=''
signup(){
  let obj={
    firstname:this.firstname,
    lastname:this.lastname,
    email:this.email,
    password:this.password

  }
let checkuser=  this.arrayuser.push(obj)

if(checkuser){
  this.msg='Successfully registered'
  localStorage.setItem('angularuser',JSON.stringify(this.arrayuser))
   setTimeout(() => {
    
     this.router.navigate(['login'])
   }, 3000);
}


}
}
