import styled from '@emotion/styled';
import { Accordion } from '@mui/material';

export const MuiAccordion = styled(Accordion)`
  & .MuiAccordion-root {
    border-radius: 0px!important;
  }
  padding: 0px!important;
  margin: 0px!important;
`;


export const MuiAccordeonSummaryTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  & svg {
    font-size: 12px;
  }
`;

export const SummaryTitle = styled.div`
  font-size: 12px;
  font-weight: 500;
`;