import React from 'react';
import HeaderDefault from '@/components/themes/default/HeaderDefault';
import { HeaderProvider } from '@/contexts/HeaderContext';

const HeaderSimple = () => {
	return (
		<HeaderProvider>
			<HeaderDefault />
		</HeaderProvider>
	);
};

export default HeaderSimple;
