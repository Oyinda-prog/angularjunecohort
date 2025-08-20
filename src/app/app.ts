import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signup } from './signup/signup';
import { Aboutus } from "./aboutus/aboutus";
import { Signin } from "./signin/signin";
interface ObjInterface{
  name:string,
  age:number,
  gender:string
}
interface UserInterface{
  name:string|number,
  age:number,
  gender:string,
  address:{
    name:string,
    postalcode:string
  },
  location:(ObjInterface|number)[]
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Signup, Aboutus],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'clasfs';
  public car:undefined|string
  public user:UserInterface={
    name:'',
    age:90,
    gender:'female',
    address:{
      name:'',
      postalcode:'',
    },
    location:[{
      name:'',
      age:45,
      gender:''
    },
  345]
  }
  public firstname='Oyindamola';
  public lastname='Owolabi'
  public profile_picture:any=true
  public firstarray:(number|string|ObjInterface)[]=[1,2,3,'oyindamola',{
    name:"Johnson",
    age:56,
    gender:'Female'
  }]
   public age:number|string=19;
  public check=''
  public obj:ObjInterface={
    name:"Johnson",
    age:12,
    gender:'Female'
  }


  public address:string|number='No 1, Oke-Aanu, Ile Alhaji Fatai'
  
 
   ngOnInit(){
    this.car='Toyota'
    this.check=''
    this.obj.name=''
    this.address=''
    this.age=45
    console.log(this.address);
    
   }
}
