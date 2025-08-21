import { Close, LocalMallOutlined, ShoppingBagOutlined } from '@mui/icons-material';

import {
	MuiBox,
	MuiTypograpyhy,
	MuiBoxActions,
	MuiBoxtitle,
	MuiButton,
	MuiContainer,
	MuiDrawer,
	MuiIconButton,
	CartEmpty,
	MuiBoxCartEmpty,
} from './style';

import { useCheckoutContext } from '@/contexts/CheckoutContext';

import { toMoney } from '@/utils/mask';
import ProductCardCart from '@/components/themes/default/ProductCardCart';
import { useSession } from 'next-auth/react';
import { useHeaderContext } from '@/contexts/HeaderContext';

type DrawerCartProps = {
	open: boolean;
	onClose: () => void;
};

const DrawerCart = ({ open, onClose }: DrawerCartProps) => {
	const { checkoutItems, getTotalPrice, createCheckout } = useCheckoutContext();
	const { handleSetLoginModal } = useHeaderContext();

	const { data } = useSession();

	const handleCartPage = () => {
		if (!data) {
			handleSetLoginModal(() => createCheckout(checkoutItems), true);
			return;
		} else {
			createCheckout(checkoutItems);
		}
	};

	return (
		<MuiDrawer anchor="right" open={open} title="Cart" onClose={onClose}>
			<MuiBoxtitle>
				<MuiBox>
					<ShoppingBagOutlined />
					<MuiTypograpyhy variant="subtitle2">{checkoutItems.length} items</MuiTypograpyhy>
				</MuiBox>
				<MuiIconButton onClick={onClose}>
					<Close />
				</MuiIconButton>
			</MuiBoxtitle>
			{checkoutItems.length > 0 ? (
				<>
					<MuiContainer>
						{checkoutItems.map(product => (
							<ProductCardCart key={product.id} id={product.id} src={product.src} title={product.title} price={product.price} />
						))}
					</MuiContainer>
					<MuiBoxActions>
						<MuiTypograpyhy variant="subtitle1" fontWeight={600}>
							Total: {toMoney(getTotalPrice())}
						</MuiTypograpyhy>
						<MuiButton onClick={handleCartPage} fullWidth variant="contained" disableElevation>
							Comprar Agora
						</MuiButton>
					</MuiBoxActions>
				</>
			) : (
				<MuiBoxCartEmpty>
					<LocalMallOutlined fontSize="large" />
					<CartEmpty>Seu carrinho está vazio :(</CartEmpty>
				</MuiBoxCartEmpty>
			)}
		</MuiDrawer>
	);
};

export default DrawerCart;
