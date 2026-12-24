import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { About } from './about/about';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employees', component: Employees },
    { path: 'about', component: About },
    { path: 'products', component: Products },
    { path: 'products/:id', component: ProductDetails }
];