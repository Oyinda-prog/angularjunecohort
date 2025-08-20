import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-firstpage',
  imports: [CommonModule],
  templateUrl: './firstpage.html',
  styleUrl: './firstpage.css'
})
export class Firstpage {
box=false
color='black'
changecolor(){
  this.box=!this.box
  console.log(this.box);
  
}
}
