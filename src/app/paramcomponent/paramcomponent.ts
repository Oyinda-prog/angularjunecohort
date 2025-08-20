import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-paramcomponent',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './paramcomponent.html',
  styleUrl: './paramcomponent.css'
})
export class Paramcomponent {
  public form:FormGroup;
  constructor(public actr:ActivatedRoute,public route:Router,public formbuilder:FormBuilder){
this.form=formbuilder.group({
  fname:'',
  lname:"",
  email:""
})
  }
  submit(){
    console.log(this.form.value['fname']);
    this.form.controls['fname'].setValue('')
    
  }
  // constructor(){}
  public firstname: string = '';
  public arr:{
    fname:string,
    lname:string,
    id:number
  }[]=[
  {
    fname:'',
  lname:'',
  id:0
  }

  ]
public objone:{
    fname:string,
    lname:string,
    id:number
  }={
    fname:'',
    lname:'',
    id:0
  }
  
  ngOnInit(){
 this.arr=   JSON.parse(localStorage.getItem('arrayone') || '[]');
    console.log(this.arr);
    console.log(Number(this.actr.snapshot.params['index']));
    // let objone=this.arr.find((item=>item.id===this.actr.snapshot.params['index']));
    this.objone=this.arr.find((item=>item.id===Number(this.actr.snapshot.params['index']))) || {'fname':'','lname':'','id':0};
    console.log(this.objone);
    
    
  }
  send(){
this.route.navigate(['about',this.actr.snapshot.params['index']])
  }
}
