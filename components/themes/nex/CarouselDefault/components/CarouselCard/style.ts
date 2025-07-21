import { Box, Paper, Typography, Button } from '@mui/material';
import Image from 'next/image';
import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
  /* display: flex; */
  /* flex-direction: column; */
  /* justify-content: center; */
  /* align-items: flex-start; */
  /* padding: 48px 64px; */
  height: 500px;
  width: 100%;
  /* display: flex; */
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #000;
  /* position: relative; */
  /* background: linear-gradient(90deg, #0f2027 0%, #2c5364 100%); */
  /* border-radius: 48px; */
  /* overflow: hidden; */
  /* box-shadow: 0 8px 32px rgba(0,0,0,0.5); */
  /* margin: 0 auto; */
  /* max-width: 1100px; */
`;

export const TitleCarousel = styled(Typography)`
  font-size: 2.8rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
`;

export const DescriptionCarousel = styled(Typography)`
  text-align: left;
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 24px;
`;

export const MuiContainer = styled(Box)`
  flex-grow: 1;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  height: 100%;
  /* align-items: flex-start; */
  /* background-color: #000; */
  justify-content: center;
  width: 100%;
  margin: 0 auto;
  position: relative;
`;

export const MuiImage = styled(Image)``;

export const RoundedButton = styled(Button)`
  border-radius: 32px;
  /* padding: 12px 32px; */
  font-size: 1.1rem;
  background-color: #fff;
  box-shadow: none;
  font-weight: bold;
  /* margin-top: 32px; */
`; 