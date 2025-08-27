// src/pages/Home/HomeIndex.tsx
import React, { useState, useCallback } from 'react';

import { useHomeContext } from '@/contexts/HomeContext';

import { ComponentConfig, Theme } from '@/models/HomeInterface';
import componentsMap from '@/components/componentsMap';
import { PuckRenderer } from '@/components/Brillify/config/PuckRenderer';
import { conf } from '@/components/Brillify/config';

const HomeIndex: React.FC = () => {
	const { home } = useHomeContext();

	const [openModalNewsletter, setOpenModalNewsletter] = useState(true);

	const handleCloseModalNewsLetter = useCallback(() => setOpenModalNewsletter(false), []);
	const handleOpenModalNewsletter = useCallback(() => setOpenModalNewsletter(true), []);

	const functionMap: { [key: string]: () => void } = {
		handleCloseModalNewsLetter,
		handleOpenModalNewsletter,
	};

	const processProps = (props: { [key: string]: any }, theme: Theme) => {
		const processedProps: { [key: string]: any } = {};

		Object.entries(props).forEach(([key, value]) => {
			if (typeof value === 'string') {
				if (value.startsWith('home.')) {
					const keys = value.split('.').slice(1);
					let propValue: any = home;
					keys.forEach(k => {
						propValue = propValue ? propValue[k] : undefined;
					});
					processedProps[key] = propValue;
				} else if (functionMap[value]) {
					processedProps[key] = functionMap[value];
				} else {
					processedProps[key] = value;
				}
			} else {
				processedProps[key] = value;
			}
		});

		return processedProps;
	};

	const renderComponent = (component: ComponentConfig, index: number) => {
		const theme: Theme = component.theme || 'default';
		const Component = componentsMap[theme][component.type];

		if (!Component) {
			console.warn(`Componente "${component.type}" não encontrado no tema "${theme}".`);
			return null;
		}

		const processedProps = processProps(component.props, theme);

		return <Component key={index} {...processedProps} />;
	};

	// const modalNewsletterDefaultConfig = home.components.find(
	// 	(component: any) => component.type === 'ModalNewsletter' && component.theme === 'default'
	// );

	// const modalNewsletterNeonConfig = home.components.find(
	// 	(component: any) => component.type === 'ModalNewsletter' && component.theme === 'neon'
	// );

	console.log({ home })
	console.log('Components:', home.content)

	// Filtrar apenas componentes que existem na configuração do Puck
	const validComponents = home.content?.filter((component: any) => {
		const isValid = conf.components[component.type as keyof typeof conf.components];
		if (!isValid) {
			console.warn(`Componente não encontrado na configuração do Puck: ${component.type}`);
		}
		return isValid;
	}) || [];

	// Transformar dados do home para o formato esperado pelo Puck
	const puckData = {
		root: home.root,
		content: validComponents.map((component: any, index: number) => ({
			type: component.type,
			props: {
				id: component.id || `component-${index}`,
				...component.props
			}
		})),
		zones: home.zones
	};

	return (
		<>
			<PuckRenderer data={puckData}/>
			{/* {modalNewsletterDefaultConfig && <ModalNewsletterDefault open={openModalNewsletter} onClose={handleCloseModalNewsLetter} />} */}

			{/* {modalNewsletterNeonConfig && <ModalNewsletterNeon open={openModalNewsletter} onClose={handleCloseModalNewsLetter} />} */}
			{/* <RenderBlocks blocks={home.components} /> */}
			{/* Renderização Dinâmica dos Componentes Excluindo ModalNewsletter */}
			{/* {home.components
				.filter(
					(component: any) =>
						component.type !== 'ModalNewsletter' ||
						(component.type === 'ModalNewsletter' && component.theme !== 'default' && component.theme !== 'neon')
				)
				.map((component: any, index: any) => renderComponent(component, index))} */}
		</>
	);
};

export default HomeIndex;
