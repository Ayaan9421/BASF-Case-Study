export interface Book {
        id: string;
        title: string;
        authors: string;
        genre: string;
        averageRating: number;
        thumbnail?: string;
        description?: string;
}

export interface GoogleBooksVolume {
        id: string;
        volumeInfo: {
                title: string;
                authors?: string[];
                categories?: string[];
                averageRating?: number;
                description?: string;
                imageLinks?: {
                        thumbnail?: string;
                };
        };
}

export interface GoogleBooksResponse {
        items?: GoogleBooksVolume[];
}
