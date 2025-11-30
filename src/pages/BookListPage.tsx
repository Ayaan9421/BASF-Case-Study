import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Layout, Input, Typography, Space } from 'antd';
import BookTable from '../components/BookTable';
import { type Book, type GoogleBooksResponse, type GoogleBooksVolume } from '../types/book';

const { Header, Content } = Layout;
const { Title } = Typography;
const { Search } = Input;

const transformVolumeToBook = (volume: GoogleBooksVolume): Book => {
        const { id, volumeInfo } = volume;
        return {
                id,
                title: volumeInfo.title,
                authors: volumeInfo.authors?.join(', ') ?? 'Unknown Author',
                genre: volumeInfo.categories?.[0] ?? 'General',
                averageRating: volumeInfo.averageRating ?? 0,
                thumbnail: volumeInfo.imageLinks?.thumbnail,
                description: volumeInfo.description ?? '',
        };
};

const BookListPage: React.FC = () => {
        const [books, setBooks] = useState<Book[]>([]);
        const [searchText, setSearchText] = useState('');
        const [loading, setLoading] = useState(false);
        const navigate = useNavigate();

        useEffect(() => {
                const fetchBooks = async () => {
                        setLoading(true);
                        try {
                                // Simple public query – can be adjusted per requirements
                                const response = await axios.get<GoogleBooksResponse>(
                                        'https://www.googleapis.com/books/v1/volumes?q=subject:fiction&maxResults=40',
                                );
                                console.log(response.data);

                                const volumes = response.data.items ?? [];
                                const mapped: Book[] = volumes.map(transformVolumeToBook);
                                setBooks(mapped);
                        } catch (error) {
                                // In real app, show error notification; for challenge, just console.log
                                console.error('Failed to fetch books', error);
                                setBooks([]);
                        } finally {
                                setLoading(false);
                        }
                };

                void fetchBooks();
        }, []);

        const filteredBooks = useMemo(() => {
                const query = searchText.toLowerCase();
                if (!query) return books;
                return books.filter((book) => {
                        return (
                                book.title.toLowerCase().includes(query) ||
                                book.authors.toLowerCase().includes(query)
                        );
                });
        }, [books, searchText]);

        const handleSearch = (value: string) => {
                setSearchText(value);
        };

        const handleBookDoubleClick = (book: Book) => {
                navigate(`/books/${book.id}`);
        };

        return (
                <Layout style={{ minHeight: '100vh' }}>
                        <Header
                                style={{
                                        background: '#001529',
                                        display: 'flex',
                                        alignItems: 'center',
                                        paddingInline: 24,
                                }}
                        >
                                <Title level={3} style={{ color: '#fff', margin: 0 }}>
                                        Book Recommendation System
                                </Title>
                        </Header>
                        <Content style={{ padding: '24px 48px' }}>
                                <Space
                                        direction="vertical"
                                        size="large"
                                        style={{ width: '100%', marginBottom: 24 }}
                                >
                                        <Search
                                                placeholder="Search by Title or Author"
                                                onSearch={handleSearch}
                                                onChange={(e) => setSearchText(e.target.value)}
                                                allowClear
                                                enterButton
                                        />
                                </Space>

                                <BookTable
                                        books={filteredBooks}
                                        onDoubleClick={handleBookDoubleClick}
                                        loading={loading}
                                />
                        </Content>
                </Layout>
        );
};

export default BookListPage;
