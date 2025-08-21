import 'react-multi-carousel/lib/styles.css';

import React, { useEffect, useState } from 'react';
import MultiCarousel from 'react-multi-carousel';
import CarouselCard from './components/CarouselCard';
import { Skeleton } from '@mui/material';
import { useHomeContext } from '@/contexts/HomeContext';
import { Banner } from '@/models/BannerInterface';

type CarouselProps = {
	loading?: boolean;
};

const Carousel = ({ loading }: CarouselProps) => {
	const { fetchBanners, loadingBanners } = useHomeContext();
	const [banners, setBanners] = useState<Banner[]>([]);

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

	useEffect(() => {
		fetchBanners().then(res => {
			setBanners(res);
		});
	}, [fetchBanners]);

	return (
		<>
			{loadingBanners ? (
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
							backgroundPositionX="start"
							backgroundPositionY="top"
						/>
					))}
				</MultiCarousel>
			)}
		</>
	);
};

export default Carousel;
