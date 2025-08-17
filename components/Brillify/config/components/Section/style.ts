import styled from '@emotion/styled';
import { Grid } from '@mui/material';
import { ComponentConfig, Slot } from "@measured/puck";

export const MuiSection = styled.div`

  &:not(.Section .Section) {
    padding-inline-start: 16px;
    padding-inline-end: 16px;
  }

  @media (min-width: 768px) {
    &:not(.Section .Section) {
      padding-inline-start: 24px;
      padding-inline-end: 24px;
    }
  }

  .Section-inner {
    margin-inline-start: auto;
    margin-inline-end: auto;
    height: 100%;
    width: 100%;
  }

  .Section .Section .Section-inner {
    margin-inline-start: 0;
    margin-inline-end: 0;
  }
`;




