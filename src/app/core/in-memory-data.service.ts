import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Product } from '../models/product.model';
import { User } from '../models/user.model';
import { Review } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class InMemoryDataService implements InMemoryDbService {
	createDb() {
		const products: Product[] = [
			{
				id: 1,
				name: 'Apex Pro 15 (2025)',
				category: 'laptops',
				description: '15-inch performance laptop with Intel Core i7, RTX 4060.',
				price: 1599,
				currency: 'USD',
				images: [
					{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80', alt: 'Apex Pro 15' }
				],
				specs: {
					brand: 'Apex',
					processor: 'Intel Core i7-13700H',
					ramGb: 16,
					storage: '1TB SSD',
					gpu: 'NVIDIA RTX 4060 8GB',
					display: '15.6" 165Hz QHD',
					ports: ['USB-C', 'USB-A', 'HDMI', 'SD']
				},
				stock: 12,
				popularityScore: 90,
				createdAt: new Date().toISOString()
			},
			{
				id: 2,
				name: 'Quantum Station X',
				category: 'desktops',
				description: 'Compact desktop with Ryzen 7 and RX 7700 XT.',
				price: 1899,
				currency: 'USD',
				images: [
					{ url: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80', alt: 'Quantum Station X' }
				],
				specs: {
					brand: 'Quantum',
					processor: 'AMD Ryzen 7 7800X',
					ramGb: 32,
					storage: '2TB SSD',
					gpu: 'Radeon RX 7700 XT',
					ports: ['USB-C', 'USB-A', 'DisplayPort', 'HDMI', 'Ethernet']
				},
				stock: 8,
				popularityScore: 75,
				createdAt: new Date().toISOString()
			},
			{
				id: 3,
				name: 'HyperDrive USB-C Hub',
				category: 'accessories',
				description: '7-in-1 hub with 100W PD, HDMI, and SD card reader.',
				price: 89,
				currency: 'USD',
				images: [
					{ url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=80', alt: 'USB-C Hub' }
				],
				specs: {
					brand: 'Hyper',
					processor: 'N/A',
					ramGb: 0,
					storage: 'N/A'
				},
				stock: 42,
				popularityScore: 60,
				createdAt: new Date().toISOString()
			},
			// Extra mock products to match Home page IDs (101+)
			{
				id: 101,
				name: 'Apex Pro 15 (2025)',
				category: 'laptops',
				description: '15-inch performance laptop with Intel Core i7, RTX 4060.',
				price: 1599,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=Apex+Pro+15', alt: 'Apex Pro 15' } ],
				specs: {
					brand: 'Apex',
					processor: 'Intel Core i7-13700H',
					ramGb: 16,
					storage: '1TB SSD',
					gpu: 'NVIDIA RTX 4060 8GB',
					display: '15.6" 165Hz QHD',
					ports: ['USB-C', 'USB-A', 'HDMI', 'SD']
				},
				stock: 12,
				popularityScore: 90,
				createdAt: new Date().toISOString()
			},
			{
				id: 102,
				name: 'Quantum Station X',
				category: 'desktops',
				description: 'Compact desktop with Ryzen 7 and RX 7700 XT.',
				price: 1899,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=Quantum+Station+X', alt: 'Quantum Station X' } ],
				specs: {
					brand: 'Quantum',
					processor: 'AMD Ryzen 7 7800X',
					ramGb: 32,
					storage: '2TB SSD',
					gpu: 'Radeon RX 7700 XT',
					ports: ['USB-C', 'USB-A', 'DisplayPort', 'HDMI', 'Ethernet']
				},
				stock: 8,
				popularityScore: 75,
				createdAt: new Date().toISOString()
			},
			{
				id: 103,
				name: 'HyperDrive USB-C Hub',
				category: 'accessories',
				description: '7-in-1 hub with 100W PD, HDMI, and SD card reader.',
				price: 89,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=USB-C+Hub', alt: 'USB-C Hub' } ],
				specs: {
					brand: 'Hyper',
					processor: 'N/A',
					ramGb: 0,
					storage: 'N/A'
				},
				stock: 42,
				popularityScore: 60,
				createdAt: new Date().toISOString()
			},
			{
				id: 104,
				name: 'Apex Ultralight 14',
				category: 'laptops',
				description: '14-inch ultralight with Intel Core Ultra 7, OLED display.',
				price: 1799,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=Apex+Ultralight+14', alt: 'Apex Ultralight 14' } ],
				specs: {
					brand: 'Apex',
					processor: 'Intel Core Ultra 7',
					ramGb: 32,
					storage: '1TB SSD',
					display: '14" 120Hz OLED'
				},
				stock: 15,
				popularityScore: 85,
				createdAt: new Date().toISOString()
			},
			{
				id: 105,
				name: 'Nebula Air 13',
				category: 'laptops',
				description: 'Ultra-portable 13" laptop with long battery life.',
				price: 1299,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=Nebula+Air+13', alt: 'Nebula Air 13' } ],
				specs: {
					brand: 'Nebula',
					processor: 'Intel Core i5',
					ramGb: 16,
					storage: '512GB SSD',
					display: '13.3" 60Hz FHD'
				},
				stock: 20,
				popularityScore: 55,
				createdAt: new Date().toISOString()
			},
			{
				id: 106,
				name: 'Quantum Tower Pro',
				category: 'desktops',
				description: 'High-performance tower for creators and gamers.',
				price: 2399,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=Quantum+Tower+Pro', alt: 'Quantum Tower Pro' } ],
				specs: {
					brand: 'Quantum',
					processor: 'Intel Core i9',
					ramGb: 64,
					storage: '2TB SSD',
					gpu: 'NVIDIA RTX 4080'
				},
				stock: 5,
				popularityScore: 70,
				createdAt: new Date().toISOString()
			},
			{
				id: 107,
				name: 'Apex Wireless Mouse',
				category: 'accessories',
				description: 'Ergonomic wireless mouse with silent clicks.',
				price: 49,
				currency: 'USD',
				images: [ { url: 'https://via.placeholder.com/600x400?text=Wireless+Mouse', alt: 'Wireless Mouse' } ],
				specs: {
					brand: 'Apex',
					processor: 'N/A',
					ramGb: 0,
					storage: 'N/A'
				},
				stock: 100,
				popularityScore: 40,
				createdAt: new Date().toISOString()
			}
		];

		const users: User[] = [
			{
				id: 1,
				username: 'admin',
				password: 'admin',
				firstName: 'Admin',
				lastName: 'User',
				email: 'admin@tech-store.test',
				role: 'admin'
			},
			{
				id: 2,
				username: 'jane',
				password: 'password',
				firstName: 'Jane',
				lastName: 'Doe',
				email: 'jane@example.com',
				role: 'customer'
			}
		];

		const reviews: Review[] = [
			{ id: 1, productId: 1, username: 'jane', rating: 5, comment: 'Fantastic laptop for dev and gaming!', createdAt: new Date().toISOString() },
			{ id: 2, productId: 2, username: 'admin', rating: 4, comment: 'Powerful small form factor desktop.', createdAt: new Date().toISOString() }
		];

		return { products, users, reviews };
	}
}


