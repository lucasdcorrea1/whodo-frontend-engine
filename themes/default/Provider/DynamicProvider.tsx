// themes/newage/DynamicProvider.tsx

import React, { ReactNode } from 'react';
import { StoreThemeProvider } from './ThemeProvider';
// import DynamicIndex from '../Dynamic/DynamicIndex';
// import { DynamicProvider as DynamicProviderContext } from '@/contexts/DynamicContext';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface DynamicProviderProps {
	// children?: ReactNode; // Aqui você define que pode receber children...
}

const DynamicProvider: React.FC<DynamicProviderProps> = () => {
	return (
		<StoreThemeProvider>
			<></>
			{/* <DynamicProviderContext> */}
				{/* <DndProvider backend={HTML5Backend}>
					<DynamicIndex />
				</DndProvider> */}
			{/* </DynamicProviderContext> */}
		</StoreThemeProvider>
	);
};

export default DynamicProvider;
