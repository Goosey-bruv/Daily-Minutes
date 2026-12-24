import { Service } from '@angular/core';

export interface Product{
    id: number;
    title: string;
    category: string;
    price: number;
    rating:number;
    image: string;
    description: string;
}
@Service()
export class ProductSer {
    private products: Product[] = [{
      id: 101,
      title: 'ProBook 15" Laptop (16GB RAM, 512GB SSD)',
      category: 'Electronics',
      price: 55000,
      rating: 4.5,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEZNSHOkEUfYUGAP4-8ymCQr1h4ZShkf77K3wX1dTQdw&s=10',
      description: 'Lightweight aluminum chassis with 12-hour battery life and FHD IPS display.'
    },
    {
      id: 102,
      title: 'Galaxy Nova 5G Smartphone (128GB)',
      category: 'Electronics',
      price: 25000,
      rating: 4.3,
      image: 'https://png.pngtree.com/png-clipart/20210309/original/pngtree-android-realistic-mobile-phone-mockup-png-image_5840261.jpg',
      description: '120Hz AMOLED screen, 50MP triple camera, and 5000mAh fast-charging battery.'
    },
    {
      id: 103,
      title: 'UltraView 24" IPS Monitor',
      category: 'Electronics',
      price: 12000,
      rating: 4.4,
      image: 'https://img.magnific.com/free-psd/modern-tv-screen-isolated_23-2151430358.jpg?semt=ais_hybrid&w=740&q=80',
      description: '75Hz refresh rate with ultra-thin bezels and HDMI/DisplayPort support.'
    },
    {
      id: 104,
      title: 'KeyMaster Wireless Mechanical Keyboard',
      category: 'Accessories',
      price: 2499,
      rating: 4.6,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYQW0FouoLXX3BYYvDjpBhFJwjj98sIZmSmwwFZi0NFU42X4qMvVuaY4QR&s=10',
      description: 'Tactile brown switches with white backlight and multi-device Bluetooth.'
    },
    {
      id: 105,
      title: 'ErgoGlide Wireless Optical Mouse',
      category: 'Accessories',
      price: 899,
      rating: 4.2,
      image: 'https://img.magnific.com/free-psd/dark-grey-wireless-computer-mouse-with-scroll-wheel_84443-77048.jpg?semt=ais_hybrid&w=740&q=80',
      description: 'Silent clicks, adjustable DPI up to 3200, and ergonomic thumb rest.'
    },
    {
      id: 106,
      title: 'SoundCore Active Noise Cancelling Headphones',
      category: 'Audio',
      price: 4999,
      rating: 4.7,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoOZnEHNH0E28KDLhEc9xxcRHHkF0DvcSShz4P_TjpUw&s=10',
      description: '40-hour playtime with deep bass and hybrid active noise cancellation.'
    }];

    getProducts(): Product[]{
        return this.products;
    }
    getProductById(id: number): Product | undefined{
        return this.products.find(p => p.id === id);
    }
}