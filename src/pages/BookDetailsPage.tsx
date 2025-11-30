import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {
        Layout,
        Card,
        Typography,
        Rate,
        Input,
        Button,
        Space,
        Spin,
} from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { type Book, type GoogleBooksVolume } from '../types/book';
import { type RootState, type AppDispatch } from '../store';
import { selectReviewByBookId, setReviewForBook } from '../store/reviewsSlice';

const { Header, Content } = Layout;
const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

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

const BookDetailsPage: React.FC = () => {
        const { id } = useParams<{ id: string }>();
        const navigate = useNavigate();
        const dispatch = useDispatch<AppDispatch>();

        const [book, setBook] = useState<Book | null>(null);
        const [loading, setLoading] = useState(false);

        const existingReview = useSelector((state: RootState) =>
                id ? selectReviewByBookId(state, id) : undefined,
        );

        const [rating, setRating] = useState<number>(existingReview?.rating ?? 0);
        const [reviewText, setReviewText] = useState<string>(
                existingReview?.text ?? '',
        );

        useEffect(() => {
                if (!id) return;

                const fetchBook = async () => {
                        setLoading(true);
                        try {
                                const response = await axios.get<GoogleBooksVolume>(
                                        `https://www.googleapis.com/books/v1/volumes/${id}`,
                                );

                                const bookFromApi = transformVolumeToBook(response.data);
                                setBook(bookFromApi);
                        } catch (error) {
                                console.error('Failed to fetch book details', error);
                        } finally {
                                setLoading(false);
                        }
                };

                void fetchBook();
        }, [id]);

        useEffect(() => {
                // If existing review gets updated while on page, sync local state
                if (existingReview) {
                        setRating(existingReview.rating);
                        setReviewText(existingReview.text);
                }
        }, [existingReview]);

        const handleSaveReview = () => {
                if (!id || !book) return;

                dispatch(
                        setReviewForBook({
                                bookId: id,
                                rating,
                                text: reviewText,
                        }),
                );
        };

        const handleBack = () => {
                navigate('/books');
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
                                        Book Details
                                </Title>
                        </Header>
                        <Content style={{ padding: '24px 48px' }}>
                                <Button onClick={handleBack} style={{ marginBottom: 16 }}>
                                        Back to List
                                </Button>

                                {loading ? (
                                        <Spin />
                                ) : book ? (
                                        <Card>
                                                <Space align="start" size="large">
                                                        {book.thumbnail && (
                                                                <img
                                                                        src={book.thumbnail}
                                                                        alt={book.title}
                                                                        style={{ width: 120, height: 'auto', objectFit: 'cover' }}
                                                                />
                                                        )}

                                                        <div style={{ maxWidth: 700 }}>
                                                                <Title level={3}>{book.title}</Title>
                                                                <Paragraph>
                                                                        <Text strong>Author:</Text> {book.authors}
                                                                </Paragraph>
                                                                <Paragraph>
                                                                        <Text strong>Genre:</Text> {book.genre}
                                                                </Paragraph>
                                                                <Paragraph>
                                                                        <Text strong>Average Rating:</Text>{' '}
                                                                        {book.averageRating.toFixed(1)}
                                                                </Paragraph>
                                                                <Paragraph>
                                                                        <Text strong>Description:</Text>
                                                                        <br />
                                                                        {book.description || 'No description available.'}
                                                                </Paragraph>

                                                                <div style={{ marginTop: 24 }}>
                                                                        <Title level={4}>Your Rating & Review</Title>
                                                                        <Paragraph>
                                                                                <Text strong>Rating:</Text>
                                                                        </Paragraph>
                                                                        <Rate
                                                                                value={rating}
                                                                                onChange={(value) => setRating(value)}
                                                                        />
                                                                        <Paragraph style={{ marginTop: 16 }}>
                                                                                <Text strong>Review:</Text>
                                                                        </Paragraph>
                                                                        <TextArea
                                                                                rows={4}
                                                                                value={reviewText}
                                                                                onChange={(e) => setReviewText(e.target.value)}
                                                                                placeholder="Write your thoughts about this book..."
                                                                        />
                                                                        <Button
                                                                                type="primary"
                                                                                style={{ marginTop: 16 }}
                                                                                onClick={handleSaveReview}
                                                                        >
                                                                                Save Review
                                                                        </Button>
                                                                        {existingReview && (
                                                                                <Paragraph style={{ marginTop: 8 }}>
                                                                                        <Text type="secondary">
                                                                                                Your review is stored in app state only (lost on reload).
                                                                                        </Text>
                                                                                </Paragraph>
                                                                        )}
                                                                </div>
                                                        </div>
                                                </Space>
                                        </Card>
                                ) : (
                                        <Text>Book not found.</Text>
                                )}
                        </Content>
                </Layout>
        );
};

export default BookDetailsPage;
