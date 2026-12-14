import { Routes } from '@angular/router';

// Cada página se carga bajo demanda (lazy loading) para achicar el bundle inicial.
export const routes: Routes = [
    {
        path: 'home',
        loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent)
    },
    {
        path: 'models/:categoria/model/:id',
        loadComponent: () => import('./pages/models/model/model.component').then((m) => m.ModelComponent)
    },
    {
        path: 'models',
        loadComponent: () => import('./pages/models/models.component').then((m) => m.ModelsComponent)
    },
    {
        path: 'models/:categoria',
        loadComponent: () => import('./pages/models/models.component').then((m) => m.ModelsComponent)
    },
    {
        path: 'faqs',
        loadComponent: () => import('./pages/faqs/faqs.component').then((m) => m.FaqsComponent)
    },
    {
        path: 'about',
        loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent)
    },
    {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent)
    },
    {
        path: 'garantiaporkilometraje',
        loadComponent: () =>
            import('./pages/garantia-km/garantia-km.component').then((m) => m.GarantiaKmComponent)
    },
    {
        path: 'garantiadesatisfaccion',
        loadComponent: () =>
            import('./pages/garantia-satis/garantia-satis.component').then((m) => m.GarantiaSatisComponent)
    },
    {
        path: 'porqueDoublestar',
        loadComponent: () =>
            import('./pages/porque-doublestar/porque-doublestar.component').then(
                (m) => m.PorqueDoublestarComponent
            )
    },
    {
        path: 'privacidad',
        loadComponent: () =>
            import('./pages/privacidad/privacidad.component').then((m) => m.PrivacidadComponent)
    },
    {
        path: 'cookies',
        loadComponent: () => import('./pages/cookies/cookies.component').then((m) => m.CookiesComponent)
    },
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home'
    },
    {
        path: '**',
        redirectTo: 'home'
    },
];
