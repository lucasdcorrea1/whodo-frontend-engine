import React from 'react';
import styles from './styles.module.css';
import { Box } from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

type IconProps = {
  type: string | undefined;
};

const Icon: React.FC<IconProps> = ({ type }) => {
  const iconType = (type || '').toLowerCase();
  switch (iconType) {
    case 'grid':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="18" y="4" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="18" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="18" y="18" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2"/></svg>
      );
    case 'container':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/></svg>
      );
    case 'column':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="10" height="24" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="18" y="4" width="10" height="24" rx="2" stroke="currentColor" strokeWidth="2"/></svg>
      );
    case 'row':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="24" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="18" width="24" height="10" rx="2" stroke="currentColor" strokeWidth="2"/></svg>
      );
    case 'space':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><line x1="6" y1="16" x2="26" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="16" y1="6" x2="16" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
      );
    case 'stack':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="24" height="4" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="14" width="24" height="4" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="22" width="24" height="4" rx="2" stroke="currentColor" strokeWidth="2"/></svg>
      );
    default:
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/></svg>
      );
  }
};

type ComponentItemProps = {
  name: string | undefined;
  fullName: string | undefined;
};

export const ComponentItem: React.FC<ComponentItemProps> = ({ name, fullName }) => {
  const safeLabel = name || 'Container';
  return (
    <div className={styles.componentItem} title={safeLabel}>
      <Box display="flex" alignItems="center" gap={1}>
        <div className={styles.iconWrap}>
          <Icon type={safeLabel} />
        </div>
        <span className={styles.name}>{fullName}</span>
      </Box>
      <Box>
        <DragIndicatorIcon fontSize="small" />
      </Box>
    </div>
  );
}; 