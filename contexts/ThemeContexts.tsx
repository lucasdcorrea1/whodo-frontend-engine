// @/contexts/ThemeContexts.tsx

import ThemeApi from '@/service/api/ThemeApi';
import { createTheme, ThemeProvider as MuiThemeProvider, ThemeOptions } from '@mui/material/styles';
import React, { createContext, useContext, useState, ReactNode, FunctionComponent, useEffect } from 'react';

interface ThemeContextType {
	theme: string;
	themeJson: ThemeOptions;
	setTheme: (theme: string) => void;
	toggleTheme: () => void;
	fetchTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
	theme: 'black',
	themeJson: {},
	setTheme: () => {},
	toggleTheme: () => {},
	fetchTheme: () => {},
});
interface ThemeProviderProps {
	children: ReactNode;
}

export const blackTheme: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary: {
      main: '#000000',
      contrastText: '#fff',
    },
    background: {
      default: '#000000',
      paper: '#181818',
    },
    text: {
      primary: '#fff',
      secondary: '#b0b0b0',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          backgroundColor: '#40ABD7FC',
          color: '#000',
          borderRadius: '32px',
          fontWeight: 600,
          fontSize: '16px',
          textTransform: 'none',
          '&:hover': {
            backgroundColor: '#fff',
            color: '#000',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#181818',
          color: '#fff',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#000',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          backgroundColor: '#000',
        },
      },
    },
  },
};

export const ThemeProvider: FunctionComponent<ThemeProviderProps> = ({ children }) => {
	const [theme, setTheme] = useState<string>('default');
	const [themeJson, setThemeJson] = useState<ThemeOptions>({});

	const toggleTheme = () => {
		setTheme(currentTheme => (currentTheme === 'default' ? 'newage' : 'default'));
	};

	const fetchTheme = async () => {
		// const response = await ThemeApi.fetchTheme(company);
		// const themeName = response.themeName;

		// if (themeName == 'Light Theme') {
		// 	setTheme('default');
		// } else {
		// 	setTheme('neon');
		// }
		setThemeJson(blackTheme);
	};

	useEffect(() => {
		fetchTheme();
	}, []);

	const value = { theme, setTheme, toggleTheme, fetchTheme, themeJson };

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeContext = () => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
};
