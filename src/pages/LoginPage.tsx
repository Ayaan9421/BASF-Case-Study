import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography } from 'antd';

const { Title, Text } = Typography;

const AUTH_STORAGE_KEY = 'authUser';

interface LoginFormValues {
        username: string;
        password: string;
}

const LoginPage: React.FC = () => {
        const navigate = useNavigate();

        const onFinish = (values: LoginFormValues) => {
                // Save credentials (or initials) to localStorage
                const initials = values.username
                        .split(' ')
                        .map((part) => part.charAt(0).toUpperCase())
                        .join('');

                localStorage.setItem(
                        AUTH_STORAGE_KEY,
                        JSON.stringify({
                                username: values.username,
                                initials,
                        }),
                );

                navigate('/books', { replace: true });
        };

        return (
                <div
                        style={{
                                minHeight: '100vh',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: '#f5f5f5',
                        }}
                >
                        <Card style={{ width: 360 }}>
                                <Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
                                        Book Recommender Login
                                </Title>
                                <Form layout="vertical" onFinish={onFinish}>
                                        <Form.Item
                                                label="Username"
                                                name="username"
                                                rules={[{ required: true, message: 'Please input your username!' }]}
                                        >
                                                <Input placeholder="Enter username" />
                                        </Form.Item>
                                        <Form.Item
                                                label="Password"
                                                name="password"
                                                rules={[{ required: true, message: 'Please input your password!' }]}
                                        >
                                                <Input.Password placeholder="Enter password" />
                                        </Form.Item>

                                        {/* Remember me optional – not strictly needed, so skipped or you can add it */}

                                        <Form.Item style={{ marginTop: 16 }}>
                                                <Button type="primary" htmlType="submit" block>
                                                        Login
                                                </Button>
                                        </Form.Item>
                                </Form>
                                <Text type="secondary" style={{ display: 'block', textAlign: 'center' }}>
                                        Credentials are stored locally to guard app access.
                                </Text>
                        </Card>
                </div>
        );
};

export default LoginPage;
