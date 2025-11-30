import React from 'react';
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { type Book } from '../types/book';

interface BookTableProps {
        books: Book[];
        onDoubleClick: (book: Book) => void;
        loading?: boolean;
}

const BookTable: React.FC<BookTableProps> = ({ books, onDoubleClick, loading }) => {
        const columns: ColumnsType<Book> = [
                {
                        title: 'Title',
                        dataIndex: 'title',
                        key: 'title',
                },
                {
                        title: 'Author',
                        dataIndex: 'authors',
                        key: 'authors',
                },
                {
                        title: 'Genre',
                        dataIndex: 'genre',
                        key: 'genre',
                },
                {
                        title: 'Average Rating',
                        dataIndex: 'averageRating',
                        key: 'averageRating',
                        render: (value: number) => value?.toFixed(1),
                },
        ];

        return (
                <Table
                        rowKey="id"
                        columns={columns}
                        dataSource={books}
                        loading={loading}
                        pagination={{ pageSize: 20 }} // optional pagination: 20 per page
                        onRow={(record) => ({
                                onDoubleClick: () => onDoubleClick(record),
                        })}
                />
        );
};

export default BookTable;
