import React from 'react';
import { FieldListComponent } from './style';

export const FieldList = ({ children }: { children: React.ReactNode }) => {
  return (
    <FieldListComponent>
      {children}
    </FieldListComponent>
  );
};

FieldList.displayName = 'FieldList';
