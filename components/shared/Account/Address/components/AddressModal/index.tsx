import React, { useCallback, useEffect, useState } from 'react';

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, TextField, Typography } from '@mui/material';
import { useAccountAddressContext } from '@/contexts/AddressContext';
import { stringToNumber } from '@/utils/typeof';
import { AddressInterface, initialStateAddressInterface } from '@/models/AddressInterface';

interface AddressModalProps {
	address: AddressInterface;
	open: boolean;
	onClose: () => void;
}

const AddressModal: React.FC<AddressModalProps> = ({ address, open, onClose }) => {
	const { fetchZipcode, loading, addAddress, updateAddress } = useAccountAddressContext();
	const isEdit = !!address.id;
	const [localAddress, setLocalAddress] = useState<AddressInterface>(address);
	const [isSaveEnabled, setIsSaveEnabled] = useState(false);

	const handleFieldChange = (field: string, value: string) => {
		setLocalAddress(prev => ({ ...prev, [field]: value }));
	};

	const areRequiredFieldsFilled = useCallback(() => {
		const requiredFields: Array<keyof AddressInterface> = ['responsabily', 'cep', 'address', 'number', 'district', 'city', 'state'];
		return requiredFields.every(field => (localAddress[field]?.toString().trim() ?? '') !== '');
	}, [localAddress]);

	const handleSaveAddress = () => {
		if (!areRequiredFieldsFilled()) {
			//alert('Por favor, preencha todos os campos obrigatórios.');
			return;
		}

		if (isEdit && localAddress.id) {
			updateAddress(localAddress.id, localAddress);
		} else {
			addAddress(localAddress);
		}
		handleClose();
	};

	const handleFetchAddress = () => {
		if (stringToNumber(localAddress.cep).toString().length !== 8) return;

		fetchZipcode(localAddress.cep).then(fetchedAddress => {
			if (fetchedAddress) {
				setLocalAddress(prev => ({
					...fetchedAddress,
					id: prev.id,
					responsabily: prev.responsabily,
					number: prev.number,
					complement: prev.complement,
				}));
			}
		});
	};

	const handleClose = () => {
		onClose();
	};
	useEffect(() => {
		setLocalAddress(address);
	}, [address]);

	useEffect(() => {
		setIsSaveEnabled(areRequiredFieldsFilled());
	}, [localAddress, areRequiredFieldsFilled]);

	useEffect(() => {
		if (open && !isEdit) setLocalAddress(initialStateAddressInterface);
	}, [open, isEdit]);
	return (
		<Dialog open={open} onClose={onClose}>
			<DialogTitle>
				<Typography variant="h6" fontWeight={700}>
					{isEdit ? 'Editar Endereço' : 'Novo Endereço'}
				</Typography>
			</DialogTitle>
			<DialogContent>
				<Grid container spacing={2} padding={1}>
					<Grid item xs={12}>
						<TextField
							fullWidth
							label="Responsável"
							value={localAddress.responsabily}
							disabled={loading}
							onChange={e => handleFieldChange('responsabily', e.target.value)}
						/>
					</Grid>
					<Grid item xs={12}>
						<TextField
							fullWidth
							label="CEP"
							inputProps={{ maxLength: 8 }}
							value={localAddress.cep}
							disabled={loading}
							onChange={e => handleFieldChange('cep', e.target.value)}
							onBlur={handleFetchAddress}
						/>
					</Grid>
					{localAddress.cep.length >= 8 && (
						<>
							<Grid item xs={8} md={8}>
								<TextField
									fullWidth
									label="Endereço"
									value={localAddress.address}
									disabled={loading}
									onChange={e => handleFieldChange('address', e.target.value)}
								/>
							</Grid>
							<Grid item xs={4} md={4}>
								<TextField
									fullWidth
									label="Número"
									value={localAddress.number}
									disabled={loading}
									onChange={e => handleFieldChange('number', e.target.value)}
								/>
							</Grid>
							<Grid item xs={12} md={6}>
								<TextField
									fullWidth
									label="Bairro"
									value={localAddress.district}
									disabled={loading}
									onChange={e => handleFieldChange('district', e.target.value)}
								/>
							</Grid>
							<Grid item xs={12} md={6}>
								<TextField
									fullWidth
									label="Complemento"
									value={localAddress.complement}
									disabled={loading}
									onChange={e => handleFieldChange('complement', e.target.value)}
								/>
							</Grid>
							<Grid item xs={6}>
								<TextField fullWidth label="Cidade" value={localAddress.city} onChange={e => handleFieldChange('city', e.target.value)} />
							</Grid>
							<Grid item xs={6}>
								<TextField fullWidth label="Estado" value={localAddress.state} onChange={e => handleFieldChange('state', e.target.value)} />
							</Grid>
						</>
					)}
				</Grid>
			</DialogContent>
			<DialogActions>
				<Button onClick={handleClose} variant="outlined" color="error">
					Cancelar
				</Button>
				<Button disabled={!isSaveEnabled} onClick={handleSaveAddress} variant="contained" color="success">
					Salvar
				</Button>
			</DialogActions>
		</Dialog>
	);
};
export default AddressModal;
