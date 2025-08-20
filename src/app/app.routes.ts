import { Routes } from '@angular/router';
import { Signup } from './signup/signup';
import { Landingpage } from './landingpage/landingpage';
import { About } from './about/about';
import { Dashboard } from './dashboard/dashboard';
import { Settings } from './settings/settings';
import { Profile } from './profile/profile';
import { Errorpage } from './errorpage/errorpage';
import { Paramcomponent } from './paramcomponent/paramcomponent';
import { Para } from './para/para';
// import { Aboutus } from './aboutus/aboutus';
import { Todoapp } from './todoapp/todoapp';
import { Secondpage } from './secondpage/secondpage';
import { BehaviorSubject } from './behavior-subject/behavior-subject';
import { Eone } from './eone/eone';
import { Parentcomponent } from './parentcomponent/parentcomponent';
import { userguardGuard } from './userguard-guard';
import { Signin } from './signin/signin';
import { studentGuard } from './guards/student-guard';
import { PipE } from './pip-e/pip-e';
import { Reactiveform } from './reactiveform/reactiveform';

export const routes: Routes = [
    {path:'',component:Landingpage},
    {path:'reactiveform',component:Reactiveform},
    {path:'e',component:Eone,canActivate:[userguardGuard]},
    {path:'parent',component:Parentcomponent},
    {path:'behaviorsubject',component:BehaviorSubject},
    {path:'todo_app',component:Todoapp},
    {path:'signup',component:Signup},
    {path:'login',component:Signin},
     {path:'pipe',component:PipE},
    {path:'secondpage',component:Secondpage},
    {path:'home',redirectTo:'',pathMatch:'full'},
    {path:'landingpage',redirectTo:'',pathMatch:'full'},
    {path:'about',children:[
        {path:'',component:About},
        {path:':id',component:Para}
    ]

    },
    {path:'contact',redirectTo:'about',pathMatch:'full'},
    {path:'dashboard', canActivate:[studentGuard], children:[
        {path:'',component:Dashboard},
        {path:'settings',children:[
            {path:'',component:Settings},
            {path:'profile',component:Profile
                
            }
        ]}
    ]},
   
    {path:':index',component:Paramcomponent},
    {path:'**',component:Errorpage},


];
