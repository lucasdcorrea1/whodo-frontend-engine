// Loading.tsx
import React from "react";
import { PreLoader, LoadingContainer, Dot, LoadingText } from "./style";

const Loading: React.FC = () => {
  return (
    <PreLoader>
      <LoadingContainer>
        <Dot delay="0s" />
        <Dot delay="0.2s" />
        <Dot delay="0.4s" />
      </LoadingContainer>
      <br/>
      <LoadingText>Carregando</LoadingText>
    </PreLoader>
  );
};

export default Loading;
