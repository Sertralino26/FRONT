import { Routes } from '@angular/router';
import { Cuestionario } from './cuestionario/cuestionario';
import { Admin } from './admin/admin';
import { CrearPreguntas } from './admin/crear-preguntas/crear-preguntas';
import { VerRespuestas } from './admin/ver-respuestas/ver-respuestas';
import { Preguntas } from './admin/preguntas/preguntas';

export const routes: Routes = [
    { path: '', redirectTo: 'cuestionario', pathMatch: 'full' }, 
    { path: 'cuestionario', component: Cuestionario },
    { path:'admin',
        component:Admin,
        children:[
            {path:'preguntas',component:Preguntas},
            {path:'crear-preguntas',component:CrearPreguntas},
            {path:'ver-respuestas',component:VerRespuestas},
            {path:'',redirectTo:'preguntas',pathMatch:'full'}
        ]
    }
];
