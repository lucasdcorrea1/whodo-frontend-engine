import { AddressInterface } from './AddressInterface';

export interface CartCheckout {
	items: CartItem[];
	checkout: Checkout;
	shipping: Shipping;
	address: AddressInterface;
	payment: Payment;
	stage: CheckoutStage;
	total: number;
}

export interface CartItem {
	id: number;
	title: string;
	src: string;
	price: number;
	quantity: number;
}

export interface Shipping {
	id?: number;
	type: string;
	price: number;
	shippingTime?: number;
}

export interface Payment {
	type: 'credit' | 'debit' | 'boleto' | 'pix' | '';
	cardNumber?: number;
	cartExpirationDate?: number;
	cvv?: number;
	installments?: number;
	name: string;
}

export interface Checkout {
	observations: string;
	voucher: Voucher;
}

export interface Voucher {
	id?: number;
	name: string;
	type: 'percentage' | 'fixed' | 'free' | '';
	quantity: number;
}

export enum CheckoutStage {
	Browsing,
	Reviewing,
	Payment,
	Completed,
}

export const initialStateCartCheckout: CartCheckout = {
	items: [],
	checkout: {
		observations: '',
		voucher: {
			name: '',
			type: '',
			quantity: 0,
		},
	},
	shipping: {
		type: '',
		price: 0,
	},
	address: {
		cep: '',
		city: '',
		complement: '',
		district: '',
		number: '',
		state: '',
		address: '',
	},
	stage: CheckoutStage.Browsing,
	payment: {
		type: '',
		name: '',
	},
	total: 0,
};
