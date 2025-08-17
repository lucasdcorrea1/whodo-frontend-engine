// componentsMap.ts
import CarouselDefault from '@/components/themes/default/CarouselDefault';
import ServiceListDefault from '@/components/themes/default/ServiceList';
import ProductSliderDefault from '@/components/themes/default/ProductSlider';
import ProductListDefault from '@/components/themes/default/ProductList';
import PromotionalBannerDefault from '@/components/themes/default/PromotionalBanner';
import PromotionalBanner2Default from '@/components/themes/default/PromotionalBanner2';
import ModalNewsletterDefault from '@/components/themes/default/ModalNewsletter';
import MarqueeTextDefault from '@/components/themes/default/ScrollingBanner';
import Grid from '@/components/themes/default/Grid';
import GridColumn from '@/components/themes/default/GridColumn';
import Text from './themes/default/Text';
import ImageBlock from './themes/default/Image';
import Container from './themes/default/Container';
import Canvas from './themes/default/Canvas';
import CanvasText from './themes/default/Canvas/components/CanvasText';
import CanvasImage from './themes/default/Canvas/components/CanvasImage';

import CarouselNeon from '@/components/themes/neon/CarouselDefault';
import ServiceListNeon from '@/components/themes/neon/ServiceList';
import ProductSliderNeon from '@/components/themes/neon/ProductSlider';
import ProductListNeon from '@/components/themes/neon/ProductList';
import PromotionalBannerNeon from '@/components/themes/neon/PromotionalBanner';
import PromotionalBanner2Neon from '@/components/themes/neon/PromotionalBanner2';
import ModalNewsletterNeon from '@/components/themes/neon/ModalNewsletter';
import MarqueeTextNeon from '@/components/themes/neon/ScrollingBanner2';

import ScrollingBannerNex from '@/components/themes/nex/ScrollingBanner';
import CarouselNex from '@/components/themes/nex/CarouselDefault';
import BannerPrimaryNex from '@/components/themes/nex/BannerPrimary';
import ContentInfoNex from '@/components/themes/nex/ContentInfo';
import BannerVideoNex from '@/components/themes/nex/BannerVideo';

const componentsMap: any = {
	default: {
		ModalNewsletter: ModalNewsletterDefault,
		Carousel: CarouselDefault,
		ServiceList: ServiceListDefault,
		ProductSlider: ProductSliderDefault,
		ProductList: ProductListDefault,
		PromotionalBanner: PromotionalBannerDefault,
		PromotionalBanner2: PromotionalBanner2Default,
		ScrollingBanner: MarqueeTextDefault,
		Grid,
		GridColumn,
		Text,
		Image: ImageBlock,
		Container,
		Canvas,
		CanvasText,
		CanvasImage,
	},
	neon: {
		ModalNewsletter: ModalNewsletterNeon,
		Carousel: CarouselNeon,
		ServiceList: ServiceListNeon,
		ProductSlider: ProductSliderNeon,
		ProductList: ProductListNeon,
		PromotionalBanner: PromotionalBannerNeon,
		PromotionalBanner2: PromotionalBanner2Neon,
		ScrollingBanner: MarqueeTextNeon,
	},
	nex: {
		ScrollingBanner: ScrollingBannerNex,
		// Carousel: CarouselNex,
		BannerPrimary: BannerPrimaryNex,
		ContentInfo: ContentInfoNex,
		BannerVideo: BannerVideoNex,
	},
};

export type ComponentsMapType = {
	[theme: string]: {
		[componentName: string]: React.ComponentType<any>;
	};
};

export default componentsMap;
