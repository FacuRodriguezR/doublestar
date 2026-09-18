import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ModelComponent } from './pages/models/model/model.component';
import { ModelsComponent } from './pages/models/models.component';
import { FaqsComponent } from './pages/faqs/faqs.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { GarantiaKmComponent } from './pages/garantia-km/garantia-km.component';
import { GarantiaSatisComponent } from './pages/garantia-satis/garantia-satis.component';
import { PorqueDoublestarComponent } from './pages/porque-doublestar/porque-doublestar.component';

export const routes: Routes = [
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'models/:categoria/model/:id',
        component: ModelComponent
    },
    {
        path: 'models',
        component: ModelsComponent
    },
    {
        path: 'models/:categoria',
        component: ModelsComponent
    },
    {
        path: 'faqs',
        component: FaqsComponent
    },
    {
        path: 'about',
        component: AboutComponent
    },
    {
        path: 'contact',
        component: ContactComponent
    },
    {
        path: 'garantiaporkilometraje',
        component: GarantiaKmComponent
    },
    {
        path: 'garantiadesatisfaccion',
        component: GarantiaSatisComponent
    },
    {
        path: 'porqueDoublestar',
        component: PorqueDoublestarComponent
    },
    {
        path: '**',
        redirectTo: 'home'
    },
];
