import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-para',
  imports: [],
  templateUrl: './para.html',
  styleUrl: './para.css'
})
export class Para {
public car=''
constructor(public actr:ActivatedRoute ){

}
ngOnInit(){
  console.log(this.actr.snapshot.params['id']);
  
}
}
