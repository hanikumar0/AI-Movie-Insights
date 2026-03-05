import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, test, describe, vi } from 'vitest';
import MovieCard from '../components/movie/MovieCard';
import { Movie } from '../types/movie';

vi.mock('next/image', () => ({
    default: (props: any) => React.createElement('img', props)
}));

const mockMovie: Movie = {
    title: 'Inception',
    year: '2010',
    poster: '/inception.jpg',
    rating: '8.8',
    plot: 'A thief who steals corporate secrets...',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt'],
};

describe('MovieCard Component', () => {
    test('renders movie title and year correctly', () => {
        render(React.createElement(MovieCard, { movie: mockMovie }));

        expect(screen.getByText(/Inception/i)).toBeDefined();
        expect(screen.getByText(/2010/i)).toBeDefined();
        expect(screen.getByText(/Leonardo DiCaprio/i)).toBeDefined();
    });
});
