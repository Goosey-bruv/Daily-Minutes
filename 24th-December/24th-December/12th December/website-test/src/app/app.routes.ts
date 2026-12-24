import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { Product } from './product-ser';
import { ProductDetails } from './product-details/product-details';
import { Cart } from './cart/cart';
import { Products } from './products/products';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'products', component: Products},
    { path: 'products/:id', component: ProductDetails },
    { path: 'about', component: About },
    { path: 'contact', component: ContactUs },
    { path: 'cart', component: Cart },
    { path: '**', redirectTo: 'NotFound' }
];