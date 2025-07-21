import React from 'react';
import { ScrollingBanner, ScrollingContent, ScrollingItem } from './style';

interface NexScrollingBannerProps {
  text: string;
}

const NexScrollingBanner: React.FC<NexScrollingBannerProps> = ({ text }) => {
  if (!text) return null;
  const items = text.split('•').map((item) => item.trim()).filter(Boolean);
  const duplicatedItems = [...items, ...items];
  const factor = 1.5;
  const duration = 10 * items.length;

  return (
    <ScrollingBanner>
      <ScrollingContent bannerCount={duplicatedItems.length} factor={factor} duration={duration}>
        {duplicatedItems.map((item, i) => (
          <ScrollingItem key={i}>{item}</ScrollingItem>
        ))}
      </ScrollingContent>
    </ScrollingBanner>
  );
};

export default NexScrollingBanner; 