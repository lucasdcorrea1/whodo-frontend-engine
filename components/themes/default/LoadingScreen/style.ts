import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

const spinAnimation = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const fadeAnimation = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
`;

export const PreLoader = styled.div`
  position: fixed;
  top: 0;
  left: 0;
	background: rgba(0, 0, 0, 0.5);
  width: 100%;
  height: 100%;
  z-index: 9999;
	backdrop-filter: blur(8px);
`;

export const LoadingGraphics = styled.div`
  display: inline-block;
  width: 300px;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

export const Drone = styled.svg`
  width: 300px;
  height: 300px;
`;

// Hélice superior
export const BladeTop = styled.path`
  transform-origin: 325px 172px;
  animation: ${spinAnimation} 0.6s linear infinite;
`;

// Hélice direita
export const BladeRight = styled.path`
  transform-origin: 250px 303px;
  animation: ${spinAnimation} 0.6s linear infinite;
`;

// Hélice inferior
export const BladeBottom = styled.path`
  transform-origin: 86px 306px;
  animation: ${spinAnimation} 0.6s linear infinite;
`;

// Hélice esquerda
export const BladeLeft = styled.path`
  transform-origin: 15px 171px;
  animation: ${spinAnimation} 0.6s linear infinite;
`;

// Hélice frontal esquerda
export const BladeFrontLeft = styled.path`
  transform-origin: 88px 37px;
  animation: ${spinAnimation} 0.6s linear infinite;
`;

// Hélice frontal direita
export const BladeFrontRight = styled.path`
  transform-origin: 248px 36px;
  animation: ${spinAnimation} 0.6s linear infinite;
`;

export const LoadingText = styled.p`
  font-family: sans-serif;
  font-size: 2em;
  color: #999;
  text-transform: uppercase;
  text-align: center;
  /* animation: ${fadeAnimation} 2s linear infinite; */
`;
