import styled from '@emotion/styled';
import { Grid } from '@mui/material';
import { ComponentConfig, Slot } from "@measured/puck";

export const MuiGrid = styled.div`
  display: flex;
  flex-direction: column;
  width: auto;

  @media (min-width: 768px) {
    display: grid;
  }
`;


