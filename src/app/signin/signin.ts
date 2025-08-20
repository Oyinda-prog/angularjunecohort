import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-signin',
  imports: [FormsModule,CommonModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css'
})
export class Signin {
  constructor(public router:Router){}
email=''
password=''
msg=''
userarray:any=[]
ngOnInit(){
   this.userarray=JSON.parse(localStorage.getItem('angularuser')!)
}
signin(){
let user=this.userarray.find((user:any)=>user.email==this.email && user.password==this.password )
if (user){
  localStorage.setItem('angularcurrentuser',JSON.stringify(user))
this.router.navigate(['/dashboard'])
}
else{
 this.msg='User  does not exist '
}
}
}
