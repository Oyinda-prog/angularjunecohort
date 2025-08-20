import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-about',
  imports: [CommonModule,RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
public car=[
  {
    name:'G-wagon',
    price:1000000,
    model:'G63',
    year:2025,
    id:Math.round(Math.random()*20000000000)+'cars',
    description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit voluptatem accusantium veritatis labore atque fugiat laudantium dicta consequatur molestiae ipsam. A optio debitis ratione, quos esse placeat culpa laborum eveniet. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam ipsa, deleniti itaque blanditiis tenetur error similique ex, recusandae, illo ut mollitia eligendi accusamus? Quod nostrum dolorem suscipit officia, voluptate beatae?'
  },
  {
    name:'Rolls Royce',
    price:2000000,
    model:'Black Badge',
    year:2024,
    id:Math.round(Math.random()*20000000000)+'cars',
    description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit voluptatem accusantium veritatis labore atque fugiat laudantium dicta consequatur molestiae ipsam. A optio debitis ratione, quos esse placeat culpa laborum eveniet. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam ipsa, deleniti itaque blanditiis tenetur error similique ex, recusandae, illo ut mollitia eligendi accusamus? Quod nostrum dolorem suscipit officia, voluptate beatae?'
  },
  {
    name:'BMW',
    price:300000000,
    model:'M5',
    year:2022,
    id:Math.round(Math.random()*20000000000)+'cars',
    description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit voluptatem accusantium veritatis labore atque fugiat laudantium dicta consequatur molestiae ipsam. A optio debitis ratione, quos esse placeat culpa laborum eveniet. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam ipsa, deleniti itaque blanditiis tenetur error similique ex, recusandae, illo ut mollitia eligendi accusamus? Quod nostrum dolorem suscipit officia, voluptate beatae?'
  },
  {
    name:'Range Rover',
    price:253000000,
    model:'Velar',
    year:2014,
    id:Math.round(Math.random()*20000000000)+'cars',
    description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit voluptatem accusantium veritatis labore atque fugiat laudantium dicta consequatur molestiae ipsam. A optio debitis ratione, quos esse placeat culpa laborum eveniet. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam ipsa, deleniti itaque blanditiis tenetur error similique ex, recusandae, illo ut mollitia eligendi accusamus? Quod nostrum dolorem suscipit officia, voluptate beatae?'
  },
  {
    name:'Mercedes Benz',
    price:345000000,
    model:'C-Class',
    year:2021,
    id:Math.random()*20000000000+'car',
    description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odit voluptatem accusantium veritatis labore atque fugiat laudantium dicta consequatur molestiae ipsam. A optio debitis ratione, quos esse placeat culpa laborum eveniet. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam ipsa, deleniti itaque blanditiis tenetur error similique ex, recusandae, illo ut mollitia eligendi accusamus? Quod nostrum dolorem suscipit officia, voluptate beatae?'
  }
]

ngOnInit(){
  console.log(this.car);
  localStorage.setItem('cararray',JSON.stringify(this.car))
}
}
