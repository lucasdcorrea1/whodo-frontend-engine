import { FacebookSharp, Google, Instagram } from '@mui/icons-material';

import React from 'react';
import {
	MuiContainer,
	NextLink,
	MuiContainerBackground,
	MuiGrid,
	MuiBox,
	MuiGridContainer,
	MuiTypography,
	MuiTypographyTitle,
	NextImage,
	MuiIconButton,
	MuiContainerDevelopment,
	MuiButtonDevelopment,
} from './style';
import { useRouter } from 'next/router';

type FooterProps = {};

const Footer = ({}: FooterProps) => {
	const router = useRouter();

	const handleCreatedBy = () => {
		router.push('https://whodo.com.br?utm_source=whodo&utm_medium=footer&utm_campaign=whodo');
	};

	return (
		<MuiContainerBackground>
			<MuiContainer>
				<MuiGridContainer container>
					{/* <MuiGrid item xs={12} sm={4}> */}
						{/* <NextImage
							src="https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/WhatsApp Image 2025-01-27 at 02.51.32_1011ac76.png"
							alt="Logo"
							width={70}
							height={50}
							objectFit="contain"
						/> */}
						{/* <MuiTypography variant="subtitle2">
							A nossa loja tem como principal objetivo vender produtos de qualidade e com preços acessíveis. Acreditamos que a moda é para
							todos e que todos devem ter acesso a ela. Aproveite nossas ofertas!
						</MuiTypography> */}
					{/* </MuiGrid> */}
					<MuiGrid item xs={12} sm={4}>
						<MuiTypographyTitle variant="h6">Sobre nós</MuiTypographyTitle>
						<MuiBox display="flex" flexDirection="column">
							<NextLink href="/">Quem Somos</NextLink>
							<NextLink href="/">Termos de Uso</NextLink>
							<NextLink href="/">Política de Privacidade</NextLink>
						</MuiBox>
					</MuiGrid>
					<MuiGrid item xs={12} sm={4}>
						<MuiTypographyTitle variant="h6">Personalizado</MuiTypographyTitle>
						<MuiBox display="flex" flexDirection="column">
							<NextLink href="/">Dúvidas Comuns</NextLink>
							{/* <NextLink href="/">Rastreie</NextLink> */}
							{/* <NextLink href="/">Corporativo</NextLink> */}
							{/* <NextLink href="/">Extorno e Reembolso</NextLink> */}
						</MuiBox>
					</MuiGrid>
					<MuiGrid item xs={12} sm={4}>
						<MuiTypographyTitle variant="h6">Contatos</MuiTypographyTitle>
						<MuiBox display="flex" flexDirection="column">
							<MuiTypography variant="subtitle2">Telefone: (16) 99396-6438</MuiTypography>
							<MuiTypography>Email: suporte@whodo.com.br</MuiTypography>
							<MuiBox display="flex" gap="12px">
								<MuiIconButton onClick={() => window.open('https://facebook.com/whodo.oficial', '_blank')}>
									<FacebookSharp fontSize="small" />
								</MuiIconButton>
								<MuiIconButton onClick={() => window.open('https://www.instagram.com/whodo.oficial', '_blank')}>
									<Instagram fontSize="small" />
								</MuiIconButton>
								<MuiIconButton onClick={() => window.open('https://www.google.com/search?q=whodo group ltda', '_blank')}>
									<Google fontSize="small" />
								</MuiIconButton>
							</MuiBox>
						</MuiBox>
					</MuiGrid>
				</MuiGridContainer>
			<MuiContainerDevelopment>
				<MuiButtonDevelopment
				onClick={handleCreatedBy}
				variant="text"
				color="inherit"
				sx={{
					backgroundColor: 'transparent',
					borderRadius: '0',
				}}
				>
					Desenvolvido por <strong style={{ marginLeft: '3px' }}> Whodo Group LTDA</strong> - CNPJ: 59.704.711/0001-90
				</MuiButtonDevelopment>
			</MuiContainerDevelopment>
			</MuiContainer>
		</MuiContainerBackground>
	);
};

export default Footer;
