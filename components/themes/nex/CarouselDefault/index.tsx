import 'react-multi-carousel/lib/styles.css';
import React from 'react';
import MultiCarousel from 'react-multi-carousel';
import CarouselCard from './components/CarouselCard';
import { Skeleton, Box } from '@mui/material';

type Banner = {
  id: number;
  title?: string;
  description?: string;
  imageUrl: string;
  button?: {
    text: string;
    url: string;
  };
};

type CarouselProps = {
  banners: Banner[];
  loading?: boolean;
};

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const CarouselNex = ({ banners, loading }: CarouselProps) => {

  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      {loading ? (
        <Skeleton variant="rounded" width="100%" height={450} />
      ) : (
        <MultiCarousel
          swipeable={true}
          draggable={true}
          showDots={true}
          responsive={responsive}
          ssr={true}
          infinite={true}
          autoPlay={false}
          autoPlaySpeed={5000}
          keyBoardControl={true}
          transitionDuration={1500}
          removeArrowOnDeviceType={['tablet', 'mobile']}
        >
          {banners.map(banner => (
            <CarouselCard
              key={banner.id}
              imgUrl={banner.imageUrl}
              imgBackground={true}
              backgroundPositionX="center"
              backgroundPositionY="center"
              title={banner.title}
              description={banner.description}
              buttonLink={banner.button?.url}
              buttonText={banner.button?.text}
            />
          ))}
        </MultiCarousel>
      )}
    </Box>
  );
};

export default CarouselNex; 