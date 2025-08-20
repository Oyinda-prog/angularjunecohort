import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landingpage',
  imports: [Navbar,RouterLink,CommonModule],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css'
})
export class Landingpage {
public arr=[
    {fname:'ola',
      lname:'kola',
      id:23
    },
    {fname:'hjj',
      lname:'kla',
      id:236
    },
    {fname:'la',
      lname:'rt',
      id:45
    },

  ]

  constructor(public actr:ActivatedRoute){}

  ngOnInit(){
    console.log();
    localStorage.setItem('arrayone',JSON.stringify(this.arr));
    console.log(this.actr.snapshot.params['id']);
    
  }
}
