export interface User {
	id: number;
	username: string;
	password: string; // mock only
	firstName: string;
	lastName: string;
	email: string;
	role: 'customer' | 'admin';
}


