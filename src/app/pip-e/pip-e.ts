import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pip-e',
  imports: [CommonModule],
  templateUrl: './pip-e.html',
  styleUrl: './pip-e.css'
})
export class PipE {
 public time=new Date()
}
