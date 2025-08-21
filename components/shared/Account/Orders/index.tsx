import React, { useEffect, useState } from 'react';
import { Button, Chip, Tooltip, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { ShoppingBag } from '@mui/icons-material';
import 'react-multi-carousel/lib/styles.css';

import { useRouter } from 'next/router';
import { useOrderContext } from '@/contexts/OrderContext';
import { Order } from '@/models/OrderInterface';
import { useGlobalContext } from '@/contexts/GlobalContext';

import { MuiGridContainer } from './style';

const Orders = () => {
	const { getOrders } = useOrderContext();
	const { setLoading } = useGlobalContext();
	const router = useRouter();

	const [orders, setOrders] = useState<Order[]>([]);

	useEffect(() => {
		if (orders.length > 0) return;

		setLoading(true);
		getOrders()
			.then((res: Order[]) => {
				setOrders(res || []);
			})
			.finally(() => setLoading(false));
	}, [getOrders, orders.length, setLoading]);

	if (orders.length === 0) {
		return (
			<MuiGridContainer container direction="column" alignItems="center" justifyContent="center" sx={{ minHeight: '50vh', padding: 4 }}>
				<Typography variant="h6" gutterBottom>
					Você ainda não possui pedidos!
				</Typography>

				<ShoppingBag sx={{ fontSize: 80, color: '#ccc', marginTop: 2 }} />

				<Button variant="contained" color="primary" sx={{ marginTop: 3 }} onClick={() => router.push('/produtos')}>
					Comprar Agora
				</Button>
			</MuiGridContainer>
		);
	}

	return (
		<TableContainer component={Paper}>
			<Table aria-label="orders table">
				<TableHead>
					<TableRow>
						<TableCell>Pedido</TableCell>
						<TableCell align="right">Data do Pedido</TableCell>
						<TableCell align="right">Valor Total</TableCell>
						<TableCell align="right">Status do Pagamento</TableCell>
						<TableCell align="right">Data de Vencimento</TableCell>
						<TableCell align="right">Ações</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{orders.map((order: Order) => (
						<TableRow key={order.id}>
							<TableCell component="th" scope="row">
								#{order.id}
							</TableCell>
							<TableCell align="right">{new Date(order.orderDate).toLocaleDateString()}</TableCell>
							<TableCell align="right">R$ {order.totalPrice.toFixed(2)}</TableCell>
							<TableCell align="right">
								<Chip
									label={
										order.payment?.status === 'CONFIRMED'
											? 'Confirmado'
											: order.payment?.status === 'PENDING'
											? 'Pendente'
											: 'Sem Pagamento'
									}
									color={order.payment?.status === 'CONFIRMED' ? 'success' : order.payment?.status === 'PENDING' ? 'warning' : 'default'}
								/>
							</TableCell>
							<TableCell align="right">
								{order.payment?.dueDate ? new Date(order.payment.dueDate).toLocaleDateString() : 'Sem Data'}
							</TableCell>
							<TableCell align="right">
								<Tooltip title={order.payment?.description || 'Sem Descrição'}>
									<Button
										variant="outlined"
										size="small"
										color="primary"
										onClick={() => window.open(order.payment?.invoiceUrl, '_blank')}
										disabled={!order.payment?.invoiceUrl}
									>
										Ver Pagamento
									</Button>
								</Tooltip>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default Orders;
