// CheckoutContext.js

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import { useGlobalContext } from './GlobalContext';
import { CartCheckout, CartItem, Checkout, CheckoutStage, Shipping, Voucher, initialStateCartCheckout } from '@/models/CartInterface';
import { AddressInterface } from '@/models/AddressInterface';

import { useRouter } from 'next/router';
import { stringToNumber } from '@/utils/typeof';
import AccountAddressApi from '@/service/api/AccountAddressApi';
import { getSession } from 'next-auth/react';
import { CheckoutRequest } from '@/models/CheckoutInterface';
import CheckoutApi from '@/service/api/CheckoutApi';

interface CheckoutContextType {
	loading: boolean;
	checkoutState: CartCheckout;
	checkoutItems: CartItem[];
	checkoutShipping: Shipping;
	checkoutStage: CheckoutStage;
	checkoutCheckout: Checkout;
	checkoutAddress: AddressInterface;
	createCheckout: (checkout: CartItem[]) => void;
	createPayment: () => void;
	createOrder: () => void;
	addCheckoutItem: (item: CartItem) => void;
	addCheckoutVoucher: (voucher: Voucher) => void;
	removeCheckoutVoucher: () => void;
	getVoucher: () => Voucher;
	addCheckoutAddress: (address: AddressInterface) => void;
	removeCheckoutItem: (itemId: number) => void;
	updateCheckoutItem: (itemId: number, quantity: number) => void;
	updateCheckout: (checkout: CartCheckout) => void;
	updateCheckoutVoucher: (voucher: Voucher) => void;
	getCheckoutItemQuantity: (itemId: number) => number;
	fetchZipcode: (zipcode: string) => Promise<AddressInterface>;
	fetchShipping: () => Promise<Shipping[]>;
	getTotalPrice: () => number;
	getSubTotalPrice: () => number;
	clearCheckout: () => void;
	setCheckoutStage: (stage: CheckoutStage) => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

const getStoredCheckout = (): CartCheckout => {
	if (typeof window === 'undefined') {
		return initialStateCartCheckout;
	}

	const stored = localStorage.getItem('checkout');
	try {
		return stored ? JSON.parse(stored) : initialStateCartCheckout;
	} catch {
		return initialStateCartCheckout;
	}
};

export const CheckoutProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [checkoutState, setCheckoutState] = useState<CartCheckout>(() => getStoredCheckout());
	const { loading, setLoading, showAlert } = useGlobalContext();

	const router = useRouter();

	useEffect(() => {
		localStorage.setItem('checkout', JSON.stringify(checkoutState));
	}, [checkoutState]);

	const addCheckoutItem = (newItem: CartItem) => {
		const newItems: CartItem[] = checkoutState.items
			.map((item: CartItem) => (item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item))
			.concat(checkoutState.items.some((item: CartItem) => item.id === newItem.id) ? [] : [newItem]);
		setCheckoutState({ ...checkoutState, items: newItems });
		showAlert(`Item adicionado ao carrinho com sucesso.`, 'success');
	};

	const removeCheckoutItem = (itemId: number) => {
		const newItems = checkoutState.items.filter((item: CartItem) => item.id !== itemId);
		setCheckoutState({ ...checkoutState, items: newItems });
		showAlert('Item removido do carrinho.', 'success');
	};

	const updateCheckoutItem = (itemId: number, quantity: number) => {
		const newItems: CartItem[] = checkoutState.items.map((item: CartItem) => (item.id === itemId ? { ...item, quantity } : item));
		setCheckoutState({ ...checkoutState, items: newItems });
	};

	const addCheckoutVoucher = (voucher: Voucher) => {
		setLoading(true);
		const newVoucher: Voucher = {
			id: 1,
			name: voucher.name,
			type: 'percentage',
			quantity: 20,
		};
		setCheckoutState({ ...checkoutState, checkout: { ...checkoutState.checkout, voucher: newVoucher } });
		showAlert('Voucher adicionado com sucesso!', 'success');
		setLoading(false);
	};

	const removeCheckoutVoucher = () => {
		setCheckoutState({ ...checkoutState, checkout: { ...checkoutState.checkout, voucher: initialStateCartCheckout.checkout.voucher } });
		showAlert('voucher removido do checkout!', 'success');
	};

	const fetchZipcode = async (zipcode: string) => {
		setLoading(true);
		const zipcodeClean = stringToNumber(zipcode);
		const address = await AccountAddressApi.fetchZipcode(zipcodeClean);
		setLoading(false);
		return address;
	};

	const fetchShipping = async () => {
		setLoading(true);
		const shipping = await AccountAddressApi.fetchShipping();

		setLoading(false);
		return shipping;
	};

	const addCheckoutAddress = (address: AddressInterface) => {
		setLoading(true);
		setCheckoutState({ ...checkoutState, address });
		setLoading(false);
	};

	const clearCheckout = () => {
		setCheckoutState(initialStateCartCheckout);
		showAlert('Checkout limpo!', 'success');
	};

	const setCheckoutStage = (stage: CheckoutStage) => {
		setCheckoutState({ ...checkoutState, stage });
	};

	const createCheckout = async (checkout: CartItem[]) => {
		setLoading(true);
		let userId = null;
		if (typeof window !== 'undefined') {
			const session = await getSession();

			userId = session?.user?.id ?? 0;
		}

		const checkouRequest: CheckoutRequest = {
			installmentCount: 0,
			userId,
			items: checkout.map(item => ({ productId: item.id.toString(), quantity: item.quantity, price: item.price })),
			totalPrice: checkout.reduce((total, item) => total + item.price * item.quantity, 0),
		};
		CheckoutApi.createCheckout(checkouRequest).finally(() => {
			setLoading(false);
		});
		showAlert('Checkout iniciado!', 'success');
	};

	const getTotalPrice = () => {
		let totalPrice =
			checkoutState.items && checkoutState.items.length > 0
				? checkoutState.items.reduce((total: number, item: { price: number; quantity: number }) => total + item.price * item.quantity, 0)
				: 0;

		if (checkoutState.checkout && checkoutState.checkout.voucher) {
			const voucher = checkoutState.checkout.voucher;
			if (voucher.type === 'percentage' && voucher.quantity) {
				totalPrice = totalPrice - (totalPrice * voucher.quantity) / 100;
			}
		}

		if (checkoutState.checkout && checkoutState.shipping && checkoutState.shipping.price) {
			totalPrice += checkoutState.shipping.price;
		}

		return totalPrice;
	};

	const updateCheckout = (checkout: CartCheckout) => {
		setCheckoutState({ ...checkoutState, ...checkout });
	};
	const updateCheckoutVoucher = (voucher: Voucher) => {
		setCheckoutState({ ...checkoutState, checkout: { ...checkoutState.checkout, voucher } });
	};

	const createPayment = () => {
		setCheckoutStage(CheckoutStage.Payment);
		router.push('/checkout/payment');
	};

	const createOrder = () => {
		setCheckoutState(initialStateCartCheckout);
		router.push('/checkout/order');
		showAlert('Pedido criado com sucesso!', 'success');
	};

	return (
		<CheckoutContext.Provider
			value={{
				loading,
				createCheckout,
				createPayment,
				createOrder,
				checkoutState,
				checkoutShipping: checkoutState.shipping,
				checkoutItems: checkoutState.items,
				checkoutStage: checkoutState.stage,
				checkoutAddress: checkoutState.address,
				checkoutCheckout: checkoutState.checkout,
				addCheckoutItem,
				addCheckoutVoucher,
				removeCheckoutVoucher,
				addCheckoutAddress,
				removeCheckoutItem,
				updateCheckout,
				updateCheckoutItem,
				updateCheckoutVoucher,
				fetchZipcode,
				fetchShipping,
				getCheckoutItemQuantity: itemId => {
					const item = checkoutState.items.find((item: { id: number }) => item.id === itemId);
					return item ? item.quantity : 0;
				},
				getSubTotalPrice: () => {
					return checkoutState.items && checkoutState.items.length > 0
						? checkoutState.items.reduce(
								(total: number, item: { price: number; quantity: number }) => total + item.price * item.quantity,
								0
						  )
						: 0;
				},
				getTotalPrice,
				getVoucher: () => checkoutState.checkout.voucher,
				clearCheckout,
				setCheckoutStage,
			}}
		>
			{children}
		</CheckoutContext.Provider>
	);
};

export const useCheckoutContext = () => {
	const context = useContext(CheckoutContext);
	if (!context) {
		throw new Error('useCheckoutContext must be used within a CheckoutProvider');
	}
	return context;
};
