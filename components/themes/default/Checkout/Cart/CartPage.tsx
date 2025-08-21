import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';

import {
	Box,
	Button,
	Divider,
	Grid,
	IconButton,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	Paper,
	TextField,
	Typography,
	useMediaQuery,
} from '@mui/material';

import MuiContainer from '@/components/shared/MuiContainer';
import { useCartContext } from '@/contexts/CartContext';
import ProductCardCart from '@/components/themes/default/ProductCardCart';
import { toMoney } from '@/utils/mask';
import { useTheme } from '@mui/material/styles';
import { CartCheckout, Shipping, initialStateCartCheckout } from '@/models/CartInterface';
import { AddressInterface, initialStateAddressInterface } from '@/models/AddressInterface';
import { useAccountAddressContext } from '@/contexts/AddressContext';
import AddressCard from '../../../../shared/Account/Address/components/AddressCard';

import { useCheckoutContext } from '@/contexts/CheckoutContext';
import { CreditCard, Delete, Edit } from '@mui/icons-material';
import { useGlobalContext } from '@/contexts/GlobalContext';

const CartPage = () => {
	const { createCheckout } = useCartContext();
	const {
		fetchZipcode,
		fetchShipping,
		loading,
		checkoutCheckout,
		getVoucher,
		getTotalPrice,
		getSubTotalPrice,
		checkoutAddress,
		checkoutItems,
		checkoutStage,
		addCheckoutVoucher,
		removeCheckoutVoucher,
		addCheckoutAddress,
	} = useCheckoutContext();

	const { addressess, addAddress } = useAccountAddressContext();
	const { showAlert } = useGlobalContext();
	const theme = useTheme();

	const [cartCheckout, setCartCheckout] = useState<CartCheckout>(initialStateCartCheckout);
	const [shippings, setShippings] = useState<Shipping[]>([]);
	const [selectedIndex, setSelectedIndex] = React.useState<string>('');

	const handleListItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, index: string) => {
		const shipping = shippings.find(shipping => shipping.type === index);
		setCartCheckout(prev => {
			return {
				...prev,
				shipping: shipping || { type: '', price: 0 },
			};
		});
		setSelectedIndex(index);
	};

	const validateCep = useCallback((inputCep: string) => {
		const valid = /^\d{8}$/.test(inputCep);

		if (valid) {
			fetchZipcode(inputCep).then((address: AddressInterface) => {
				if (address.address && address.city && address.state) {
					setCartCheckout(prev => {
						return {
							...prev,
							address: {
								...prev.address,
								...address,
							},
						};
					});
				} else {
					showAlert('CEP inválido', 'error');
					setCartCheckout(prev => {
						return {
							...prev,
							address: {
								...prev.address,
								cep: '',
							},
						};
					});
				}
			});
		}
	}, [fetchZipcode, showAlert]);

	// Monitorar mudanças no CEP e validar
	useEffect(() => {
		validateCep(cartCheckout.address.cep);
	}, [cartCheckout.address.cep, validateCep]);

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const handleInputChange = (path: string, value: any) => {
		setCartCheckout(prev => {
			const keys = path.split('.');
			const lastKey = keys.pop();

			const updateNestedObject = (obj: any, keyPath: any) => {
				const lastKeyIndex = keyPath.length - 1;
				for (let i = 0; i < lastKeyIndex; ++i) {
					const key = keyPath[i];
					if (!(key in obj)) obj[key] = {};
					obj = obj[key];
				}
				obj[keyPath[lastKeyIndex]] = value;
				return obj;
			};

			// Clonando o estado anterior para evitar mutação direta
			const newState = { ...prev };

			// Atualizando o valor aninhado
			updateNestedObject(newState, keys.concat(lastKey || []));

			return newState;
		});
	};

	const [addressModalData, setAddressModalData] = useState<AddressInterface>(initialStateAddressInterface);

	const [addressModal, setAddressModal] = useState<boolean>(false);

	const [addressId, setAddressId] = useState<number>(0);
	const [isEditingAddress, setEditingAddress] = useState<boolean>(false);

	const handleEditModal = () => {
		setEditingAddress(true);
		// setAddressModalData(addressess.find(address => address.id === id) || initialStateAddressInterface);
		// setAddressModal(true);
	};

	const [confirmModal, setConfirmModal] = useState<boolean>(false);

	const openConfirmModal = () => setConfirmModal(true);
	const handleCloseConfirmModal = () => {
		setConfirmModal(false);
		setAddressId(0);
	};

	const handleDeleteConfirmModal = (id: number) => {
		setAddressId(id);
		openConfirmModal();
	};

	const handleCheckout = () => {
		// createCheckout(cartCheckout);
		setCartCheckout(initialStateCartCheckout);
	};

	const hasCompletedAddress = () => {
		const { address } = cartCheckout;
		return address.cep && address.address && address.number && address.district && address.city && address.state;
	};

	const handleAddAddress = async () => {
		if (hasCompletedAddress()) {
			setEditingAddress(false);
			addAddress(cartCheckout.address);
			addCheckoutAddress(cartCheckout.address);
			const shipping = await fetchShipping();
			setShippings(shipping);
		}
	};

	const handleAddVoucher = () => {
		addCheckoutVoucher(cartCheckout.checkout.voucher);
	};

	const handleRemoveVoucher = () => {
		removeCheckoutVoucher();
		setCartCheckout(prev => {
			return {
				...prev,
				checkout: {
					...prev.checkout,
					voucher: {
						id: 0,
						name: '',
						type: '',
						quantity: 0,
					},
				},
			};
		});
	};

	useLayoutEffect(() => {
		setCartCheckout(prev => {
			return {
				...prev,
				checkout: checkoutCheckout,
				address: { ...checkoutAddress },
				items: checkoutItems,
				stage: checkoutStage,
			};
		});
	}, [checkoutCheckout, checkoutAddress, checkoutItems, checkoutStage]);

	return (
		<MuiContainer>
			<Typography variant="h2" fontWeight={800}>
				Carrinho
			</Typography>

			<Grid container xs={12} display="flex" flexDirection="row">
				<Grid marginTop={2} item xs={12} lg={8}>
					{isLargeScreen ? (
						<Paper elevation={0} sx={{ margin: 2, marginLeft: 0 }}>
							<MuiContainer>
								{checkoutItems.map(product => (
									<ProductCardCart
										key={product.id}
										maxHeight={150}
										id={product.id}
										src={product.src}
										title={product.title}
										price={product.price}
									/>
								))}
							</MuiContainer>
						</Paper>
					) : (
						<Paper elevation={0}>
							{checkoutItems.map(product => (
								<ProductCardCart key={product.id} id={product.id} src={product.src} title={product.title} price={product.price} />
							))}
						</Paper>
					)}
				</Grid>
				<Grid marginTop={2} item xs={12} lg={4}>
					<Paper sx={{ padding: 2, marginTop: isLargeScreen ? 2 : 0 }} elevation={0}>
						<Box display="flex" gap={2} flexDirection="column">
							<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
								<Typography variant="subtitle2">Sub total</Typography>
								<Typography variant="subtitle1" fontWeight={700}>
									{toMoney(getSubTotalPrice())}
								</Typography>
							</Box>
							{getVoucher().name != '' && getVoucher().quantity != 0 && (
								<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
									<Typography variant="subtitle2" display="flex" alignItems="center" gap={1}>
										Desconto
										<Typography color="primary" variant="subtitle2" fontWeight={700} fontSize={10}>
											({getVoucher().name} - {getVoucher().quantity}%)
										</Typography>
									</Typography>
									<Typography color="error" variant="subtitle1" fontWeight={700}>
										- {toMoney((getSubTotalPrice() * getVoucher().quantity) / 100)}
									</Typography>
								</Box>
							)}
							<Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
								<Typography variant="subtitle2">Total</Typography>
								<Typography variant="subtitle1" fontWeight={700} fontSize={18}>
									{toMoney(getTotalPrice())}
								</Typography>
							</Box>
						</Box>
						<Box paddingTop={1} display="flex" flexDirection="column" gap={2}>
							<Typography variant="subtitle2" fontWeight={700}>
								Comentário adicional
							</Typography>
							<TextField
								value={cartCheckout.checkout.observations}
								onChange={e => handleInputChange('checkout.observations', e.target.value)}
								fullWidth
								multiline
								minRows={5}
							/>
							<TextField
								value={cartCheckout.checkout.voucher.name}
								disabled={checkoutCheckout.voucher.name !== '' && checkoutCheckout.voucher.quantity > 0}
								onChange={e => handleInputChange('checkout.voucher.name', e.target.value)}
								fullWidth
								label="Cupom"
							/>
							{checkoutCheckout.voucher.name !== '' && checkoutCheckout.voucher.quantity > 0 ? (
								<Button color="error" variant="contained" onClick={handleRemoveVoucher}>
									<Delete />
									Remover Cupom
								</Button>
							) : (
								<Button onClick={handleAddVoucher} fullWidth>
									Aplicar Cupom
								</Button>
							)}
						</Box>
						<Divider />
						<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
							<Typography variant="subtitle2" fontWeight={700}>
								Calcular Frete
							</Typography>

							{addressess.length > 0 && !isEditingAddress ? (
								<Grid item xs={12} lg={8}>
									<Typography variant="subtitle2" fontWeight={700}>
										Endereço de entrega
									</Typography>
									{cartCheckout.address.address && addressess.length > 0 && (
										<Box paddingTop={1} paddingBottom={1}>
											<Typography variant="subtitle2">
												{cartCheckout.address.address}, {cartCheckout.address.number} - {cartCheckout.address.district}
												<IconButton onClick={handleEditModal} color="success" size="small">
													<Edit fontSize="small" />
												</IconButton>
											</Typography>
										</Box>
									)}
									{/* <Grid container spacing={2}>
										{addressess.map(address => (
											<Grid item xs={12} md={6} lg={6} key={address.id}>
												<AddressCard address={address} onEditModal={handleEditModal} onDelete={handleDeleteConfirmModal} />
											</Grid>
										))}
									</Grid> */}
									<Typography variant="subtitle2" fontWeight={700}>
										Entregas Disponíveis
									</Typography>
									{shippings.map(shipping => (
										<ListItemButton
											key={shipping.id}
											selected={selectedIndex === shipping.type}
											onClick={event => handleListItemClick(event, shipping.type)}
										>
											<ListItemIcon>
												<CreditCard />
											</ListItemIcon>
											<Typography fontWeight={300} display="flex" alignItems="center" variant="subtitle2" gap={1}>
												{shipping.type} - {toMoney(shipping.price)}{' '}
												<Typography fontSize={10} fontWeight={700}>
													({shipping.shippingTime} dias)
												</Typography>
											</Typography>
											{/* <ListItemText primary={shipping.type} /> */}
										</ListItemButton>
									))}
								</Grid>
							) : (
								<>
									{checkoutAddress.address && addressess.length > 0 && !isEditingAddress ? (
										<>
											<Typography variant="subtitle2" fontWeight={200}>
												{cartCheckout.address.address}, {cartCheckout.address.number} - {cartCheckout.address.district} -{' '}
												{cartCheckout.address.city}/{cartCheckout.address.state}
											</Typography>
											{addressess.map(address => (
												<Grid item xs={12} md={6} lg={6} key={address.id}>
													<AddressCard address={address} onEditModal={handleEditModal} onDelete={handleDeleteConfirmModal} />
												</Grid>
											))}
										</>
									) : (
										<Grid container spacing={2}>
											<Grid item xs={12}>
												<TextField
													fullWidth
													label="CEP"
													inputProps={{ maxLength: 8 }}
													value={cartCheckout.address.cep}
													onChange={e => handleInputChange('address.cep', e.target.value)}
												/>
											</Grid>
											{cartCheckout.address.cep.length >= 8 && !loading && (
												<>
													<Grid item xs={8} md={8}>
														<TextField
															fullWidth
															label="Endereço"
															value={cartCheckout.address.address}
															onChange={e => handleInputChange('address.address', e.target.value)}
														/>
													</Grid>
													<Grid item xs={4} md={4}>
														<TextField
															fullWidth
															label="Número"
															value={cartCheckout.address.number}
															onChange={e => handleInputChange('address.number', e.target.value)}
														/>
													</Grid>
													<Grid item xs={12} md={6}>
														<TextField
															fullWidth
															label="Bairro"
															value={cartCheckout.address.district}
															onChange={e => handleInputChange('address.district', e.target.value)}
														/>
													</Grid>
													<Grid item xs={12} md={6}>
														<TextField
															fullWidth
															label="Complemento"
															value={cartCheckout.address.complement}
															onChange={e => handleInputChange('address.complement', e.target.value)}
														/>
													</Grid>
													<Grid item xs={6}>
														<TextField
															fullWidth
															label="Cidade"
															value={cartCheckout.address.city}
															onChange={e => handleInputChange('address.city', e.target.value)}
														/>
													</Grid>
													<Grid item xs={6}>
														<TextField
															fullWidth
															label="Estado"
															value={cartCheckout.address.state}
															onChange={e => handleInputChange('address.state', e.target.value)}
														/>
													</Grid>
												</>
											)}
											<Button
												sx={{ marginLeft: '16px', marginTop: '16px' }}
												disabled={cartCheckout.address.address === '' || loading}
												fullWidth
												variant="contained"
												onClick={handleAddAddress}
											>
												Adicionar endereço
											</Button>
										</Grid>
									)}
								</>
							)}
						</Box>
						<Box display="flex" flexDirection="column" gap={2} paddingTop={2}>
							{/* <Button fullWidth variant="outlined" onClick={handleProductPages}>
								Pesquisar CEP
							</Button> */}
							<Button
								disabled={(cartCheckout.address.address !== '' && addressess.length === 0) || selectedIndex === '' || loading}
								fullWidth
								variant="contained"
								onClick={handleCheckout}
							>
								Finalizar compra
							</Button>
						</Box>
					</Paper>
				</Grid>
			</Grid>
		</MuiContainer>
	);
};

export default CartPage;
