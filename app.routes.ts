import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blog } from './blog/blog';
import { Whous } from './whous/whous';
import { Error } from './error/error';
import { Privacy } from './privacy/privacy';
import { Term } from './term/term';


export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'blog',component:Blog},
    {path:'whous',component:Whous},
        {path:'privacy',component:Privacy},
    {path:'term',component:Term},
    {path:'**',component:Error},

];
