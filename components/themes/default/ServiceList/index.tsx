import React from 'react';
import 'react-multi-carousel/lib/styles.css';
import { MuiGrid, BoxService, MuiBox, MuiPaper, ServiceDescription, ServiceTitle, MuiContainer } from './style';
import { 
  BatteryChargingFull, 
  Engineering, 
  Agriculture,
  Settings,
  GpsFixed,
  Support
} from '@mui/icons-material';

const ServiceList = () => {
  return (
    <MuiContainer>
      <MuiPaper elevation={0}>
        <MuiGrid container>
          <MuiGrid item xs={12} md={4} lg={4}>
            <MuiBox>
              <BatteryChargingFull fontSize="large" />
              <BoxService>
                <ServiceTitle>Manutenção de Baterias</ServiceTitle>
                <ServiceDescription>Reparo e otimização de baterias DJI</ServiceDescription>
              </BoxService>
            </MuiBox>
          </MuiGrid>
          <MuiGrid item xs={12} md={4} lg={4}>
            <MuiBox>
              <Engineering fontSize="large" />
              <BoxService>
                <ServiceTitle>Customização</ServiceTitle>
                <ServiceDescription>Drones personalizados para sua necessidade</ServiceDescription>
              </BoxService>
            </MuiBox>
          </MuiGrid>
          <MuiGrid item xs={12} md={4} lg={4}>
            <MuiBox>
              <Settings fontSize="large" />
              <BoxService>
                <ServiceTitle>Assistência Técnica</ServiceTitle>
                <ServiceDescription>Manutenção especializada DJI</ServiceDescription>
              </BoxService>
            </MuiBox>
          </MuiGrid>
        </MuiGrid>
      </MuiPaper>
    </MuiContainer>
  );
};

export default ServiceList;
