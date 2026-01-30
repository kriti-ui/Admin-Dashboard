import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout/layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
    {path: '',
    component: LayoutComponent,
    children: [
        {path: 'dashboard', component:DashboardComponent}
    ]

    }
];
