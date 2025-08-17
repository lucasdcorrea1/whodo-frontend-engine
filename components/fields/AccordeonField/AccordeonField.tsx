import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { MuiAccordion, MuiAccordeonSummaryTitle, SummaryTitle } from './style';

interface AccordionContextType {
  expandedPanels: Set<string>;
  handleChange: (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
}

const AccordionContext = createContext<AccordionContextType>({
  expandedPanels: new Set(),
  handleChange: () => () => {},
});

interface CustomAccordionProps { 
  label: string;
  children: React.ReactNode;
  panelId: string;
  icon: React.ReactNode;
}

export const CustomAccordion = ({ 
  label, 
  children,
  panelId,
  icon
}: CustomAccordionProps) => {
  const { expandedPanels, handleChange } = useContext(AccordionContext);
  const isExpanded = expandedPanels.has(panelId);

  return (
    <MuiAccordion
      expanded={isExpanded}
      onChange={handleChange(panelId)}
      disableGutters
      sx={{
        '&:before': {
          display: 'none',
        },
        boxShadow: 'none',
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'transparent',
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          minHeight: '48px',
          backgroundColor: 'background.paper',
          '& .MuiAccordionSummary-content': {
            margin: '8px 0',
          },
        }}
      >
        <MuiAccordeonSummaryTitle>
          {icon}
          <SummaryTitle>{label}</SummaryTitle>
        </MuiAccordeonSummaryTitle>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          padding: 2,
          paddingTop: 0,
          backgroundColor: 'background.paper',
        }}
      >
        {children}
      </AccordionDetails>
    </MuiAccordion>
  );
};

export const AccordionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [expandedPanels, setExpandedPanels] = useState<Set<string>>(new Set());

  const handleChange = useCallback(
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpandedPanels(prev => {
        const newSet = new Set(prev);
        if (isExpanded) {
          newSet.add(panel);
        } else {
          newSet.delete(panel);
        }
        return newSet;
      });
    },
    []
  );

  const contextValue = {
    expandedPanels,
    handleChange,
  };

  return (
    <AccordionContext.Provider value={contextValue}>
      {children}
    </AccordionContext.Provider>
  );
};