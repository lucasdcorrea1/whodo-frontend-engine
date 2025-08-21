// // contexts/DynamicContext.tsx (exemplo)

// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import DynamicApi from '@/service/api/DynamicApi';
// import { Component } from '@/models/DynamicInterface';

// interface DynamicContextType {
// 	components: Component[]; // Renomeei 'component' -> 'components' para ficar mais claro
// 	setComponents: React.Dispatch<React.SetStateAction<Component[]>>;
// 	loading: boolean;
// 	fetchPageComponents: (slug: string) => Promise<void>;
// 	saveTemplate: (template: any) => Promise<void>;
// }

// const DynamicContext = createContext<DynamicContextType | undefined>(undefined);

// export const DynamicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
// 	const [loading, setLoading] = useState<boolean>(false);
// 	const [components, setComponents] = useState<Component[]>([]);
// 	const company = process.env.NEXT_PUBLIC_SHOP_NAME || 'defaultCompany';
// 	const token = process.env.NEXT_PUBLIC_ASAAS_ACCESS_TOKEN || 'default';

// 	const fetchPageComponents = async (slug: string) => {
// 		try {
// 			setLoading(true);
// 			const fetchedComponents = await DynamicApi.loadComponentsBySlug(slug);
// 			setComponents(fetchedComponents);
// 		} catch (error) {
// 			console.error('Failed to load components data', error);
// 		} finally {
// 			setLoading(false);
// 		}
// 	};

// 	const saveTemplate = async (template: any): Promise<void> => {
// 		try {
// 			await DynamicApi.saveTemplate(company, template, token);
// 		} catch (error) {
// 			console.error('Failed to save template', error);
// 		}
// 	};

// 	return (
// 		<DynamicContext.Provider value={{ components, setComponents, loading, fetchPageComponents, saveTemplate }}>
// 			{children}
// 		</DynamicContext.Provider>
// 	);
// };

// export const useDynamicContext = () => {
// 	const context = useContext(DynamicContext);
// 	if (!context) {
// 		throw new Error('DynamicContext must be used within a DynamicProvider');
// 	}
// 	return context;
// };
