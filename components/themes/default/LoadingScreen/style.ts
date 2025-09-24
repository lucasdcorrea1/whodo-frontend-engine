// style.ts
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.6;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
`;

export const PreLoader = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  flex-direction: column;
`;

export const LoadingContainer = styled.div`
  display: flex;
  gap: 10px;
`;

export const Dot = styled.div<{ delay: string }>`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: purple;
  animation: ${bounce} 1.2s infinite ease-in-out;
  animation-delay: ${(props) => props.delay};
`;

export const LoadingText = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: purple;
  font-family: var(--font-public-sans), sans-serif;
`;