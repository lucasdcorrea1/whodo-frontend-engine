export interface Banner {
	id: number;
	title: string;
	description: string;
	imageUrl: string;
	button?: {
		text: string;
		url: string;
	};
}
