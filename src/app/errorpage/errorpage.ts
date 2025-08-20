import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-errorpage',
  imports: [FormsModule],
  templateUrl: './errorpage.html',
  styleUrl: './errorpage.css'
})
export class Errorpage {
constructor(){}
public fname: string = '';
}
