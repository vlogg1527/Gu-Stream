
'use server';

import type { Movie } from '@/lib/data';
// import { fetchFromApi, mapApiItemToMovie } from './api-client';
// import { cache, CACHE_TTL } from '@/lib/cache';
// import { getGenres as fetchGenres } from './metadata.service';

// Mock implementations until the actual files are created
const fetchFromApi = async <T>(path: string, params?: any): Promise<any> => ({ status: false });
const mapApiItemToMovie = (item: any, path: string): Movie => ({} as Movie);
const cache = async (key: any, fn: () => any, ttl: any) => fn();
const getGenres = async () => [];
enum CACHE_TTL { SHORT, MEDIUM, LONG }
type ApiResponse = {
    status: boolean;
    items: Movie[];
    pathImage: string;
    pagination: {
        totalItems: number;
        totalItemsPerPage: number;
        currentPage: number;
        totalPages: number;
    };
};


const ITEMS_PER_PAGE = 24;

export const getMovies = async (page: number = 1, query?: string, genreSlug?: string, year?: number): Promise<ApiResponse> => {
    return cache(['getMovies', page, query, genreSlug, year], async () => {
        const defaultResponse = {
            status: false, items: [], pathImage: '', pagination: { totalItems: 0, totalItemsPerPage: ITEMS_PER_PAGE, currentPage: page, totalPages: 1 }
        };

        try {
            let params: any = { page };
            let endpoint = '/api/movies';
            
            if (query) {
                endpoint = '/api/search';
                params = { q: query, page };
            } else if (genreSlug) {
                endpoint = `/api/categories/${genreSlug}`;
            } else if (year) {
                endpoint = '/api/movies';
                params.year = year;
            }
            
            const data = await fetchFromApi<any>(endpoint, params);
            
            let apiItems = [];
            let apiPagination = {};
            let pathImage = '';

            if (data.status === 'success' && data.data) {
                 if (endpoint === '/api/search') {
                    const movies = data.data.results?.movies || [];
                    const series = data.data.results?.series || [];
                    apiItems = [...movies, ...series];
                    const totalResults = data.data.total_results || 0;
                    apiPagination = { totalItems: totalResults, totalPages: Math.ceil(totalResults / ITEMS_PER_PAGE), currentPage: page };
                 } else {
                    apiItems = data.data.items || data.data.content || [];
                    apiPagination = data.data.pagination || {};
                 }
            } else if (data.status === true && data.items) {
                 apiItems = data.items;
                 apiPagination = data.pagination;
                 pathImage = data.pathImage || '';
            } else {
                return defaultResponse;
            }
            
            if (!Array.isArray(apiItems)) return defaultResponse;

            const pagination = apiPagination || {};
            const totalItems = (pagination as any).totalItems || (pagination as any).total_items || (pagination as any).total_content || 0;
            const totalItemsPerPage = (pagination as any).totalItemsPerPage || (pagination as any).per_page || ITEMS_PER_PAGE;
            const totalPages = (pagination as any).totalPages || (pagination as any).total_pages || Math.ceil(totalItems / totalItemsPerPage) || 1;
            const currentPage = (pagination as any).currentPage || (pagination as any).current_page || page;
            
            let allItems = apiItems.map((item: any) => mapApiItemToMovie(item, pathImage));

            return {
                status: true,
                items: allItems,
                pathImage: pathImage,
                pagination: { totalItems, totalItemsPerPage, currentPage, totalPages },
            };
        } catch (error) {
            return defaultResponse;
        }
    }, CACHE_TTL.MEDIUM); // 30 minutes cache for lists
};

export const getSeries = async (page: number = 1): Promise<ApiResponse> => {
    return cache(['getSeries', page], async () => {
        const defaultResponse = {
            status: false, items: [], pathImage: '', pagination: { totalItems: 0, totalItemsPerPage: ITEMS_PER_PAGE, currentPage: page, totalPages: 1 }
        };
        try {
            const response = await fetchFromApi<any>('/api/series', { page });
            if (response.status !== 'success' || !response.data || !Array.isArray(response.data.series)) {
                return defaultResponse;
            }

            const movies = response.data.series.map((item: any) => mapApiItemToMovie(item, ''));
            const { pagination } = response.data;

            return {
                status: true,
                items: movies,
                pathImage: '',
                pagination: {
                    totalItems: pagination.total_items,
                    totalItemsPerPage: pagination.per_page,
                    currentPage: pagination.current_page,
                    totalPages: pagination.total_pages,
                },
            };

        } catch(e) {
            return defaultResponse;
        }
    }, CACHE_TTL.MEDIUM); // 30 minutes cache
};

export const getMovieDetails = async (slug: string): Promise<{ status: boolean; movie: Movie | null }> => {
    return cache(['getMovieDetails', slug], async () => {
        try {
            const response = await fetchFromApi<any>(`/api/movies/${slug}`);
            
            let itemData;
            let pathImage = '';

            if (response?.item) {
                itemData = response.item;
                pathImage = response.pathImage || '';
            } else if (response?.data) {
                itemData = response.data;
            }

            if (itemData) {
                const movie = mapApiItemToMovie(itemData, pathImage);
                return { status: true, movie };
            }
            
            return { status: false, movie: null };

        } catch (error) {
            return { status: false, movie: null };
        }
    }, CACHE_TTL.LONG); // 2 hours cache for details
}

export const getSeriesDetails = async (slug: string): Promise<{ status: boolean; movie: Movie | null }> => {
    return cache(['getSeriesDetails', slug], async () => {
        try {
            const response = await fetchFromApi<any>(`/api/series/${slug}`);
            
            let itemData = null;
            let pathImage = '';

            if (response?.data?.series) {
                 itemData = response.data.series;
            } else if (response?.data) {
                 itemData = response.data;
            } else if (response?.item) {
                 itemData = response.item;
                 pathImage = response.pathImage || '';
            }

            if (itemData) {
                const movie = mapApiItemToMovie(itemData, pathImage);
                return { status: true, movie };
            }
            
            return { status: false, movie: null };

        } catch (error) {
            // As a fallback, try the movies endpoint
            try {
                const movieResponse = await getMovieDetails(slug);
                if (movieResponse.status) {
                    return movieResponse;
                }
            } catch (fallbackError) {
                 // fallback failed, return original error response
            }
            return { status: false, movie: null };
        }
    }, CACHE_TTL.LONG); // 2 hours cache for details
}

export const getRelatedMovies = async (slug: string): Promise<Movie[]> => {
    return cache(['getRelatedMovies', slug], async () => {
        try {
            const response = await fetchFromApi<any>(`/api/movies/${slug}/related`);
            const items = response?.data?.related_movies || [];
            
            if (Array.isArray(items)) {
                return items.map((item: any) => mapApiItemToMovie(item, ''));
            }

            return [];
        } catch (error) {
            return [];
        }
    }, CACHE_TTL.MEDIUM); // 30 minutes cache for related
};

export const getLatestUpdates = async (page: number = 1, limit: number = 40): Promise<ApiResponse> => {
    return cache(['getLatestUpdates', page, limit], async () => {
        const defaultResponse = {
            status: false, items: [], pathImage: '', pagination: { totalItems: 0, totalItemsPerPage: limit, currentPage: page, totalPages: 1 },
        };

        try {
            // Add required parameters based on the actual API
            const data = await fetchFromApi<any>(`/api/latest_update`, { 
                page, 
                limit, 
                type: 'all', 
                days: 30 
            });

            // Handle the actual API response format
            if (data.status === true && Array.isArray(data.items)) {
                const movies = data.items.map((item: any) => mapApiItemToMovie(item, data.image_paths?.cover || ''));
                const pagination = data.pagination || {};

                return {
                    status: true,
                    items: movies,
                    pathImage: data.image_paths?.cover || '',
                    pagination: {
                        totalItems: pagination.total_items ?? 0,
                        totalItemsPerPage: pagination.limit ?? limit,
                        currentPage: pagination.page ?? page,
                        totalPages: pagination.total_pages ?? 1,
                    },
                };
            } else {
                // Log the actual response structure for debugging
                console.log('getLatestUpdates - Unexpected API response:', JSON.stringify(data, null, 2));
                return defaultResponse;
            }
        } catch (error) {
            console.error('getLatestUpdates - Error:', error);
            return defaultResponse;
        }
    }, CACHE_TTL.SHORT); // 5 minutes cache for latest updates
};

export interface AdvancedSearchParams {
  q?: string;
  type?: 'movies' | 'series' | 'all';
  categories?: string[];
  years?: string[];
  min_rating?: number;
  max_rating?: number;
  quality?: string;
  audio_type?: string;
  status?: string;
  sort?: 'relevance' | 'newest' | 'oldest' | 'rating' | 'popular' | 'title';
  page?: number;
  limit?: number;
}

export const getAdvancedSearchResults = async (filters: AdvancedSearchParams): Promise<ApiResponse> => {
    return cache(['getAdvancedSearchResults', JSON.stringify(filters)], async () => {
        const defaultResponse = {
            status: false, items: [], pathImage: '', pagination: { totalItems: 0, totalItemsPerPage: 20, currentPage: 1, totalPages: 1 }
        };
        try {
            const params: any = { ...filters };
            if (filters.categories && filters.categories.length > 0) {
                params.categories = filters.categories.join(',');
            }
            if (filters.years && filters.years.length > 0) {
                params.years = filters.years.join(',');
            }

            const data = await fetchFromApi<any>('/api/search/advanced', params);

            if (data.status !== 'success' || !data.data?.results) {
                return defaultResponse;
            }

            const movies = data.data.results.movies?.map((item: any) => mapApiItemToMovie(item, '')) || [];
            const series = data.data.results.series?.map((item: any) => mapApiItemToMovie(item, '')) || [];
            const allItems = [...movies, ...series];

            const { pagination } = data.data;

            return {
                status: true,
                items: allItems,
                pathImage: '',
                pagination: {
                    totalItems: pagination.total_items,
                    totalItemsPerPage: pagination.per_page,
                    currentPage: pagination.current_page,
                    totalPages: pagination.total_pages,
                },
            };
        } catch (error) {
            return defaultResponse;
        }
    }, CACHE_TTL.MEDIUM); // 30 minutes cache for search
};


// This is a temporary re-export until all pages are updated to use metadata.service
export const getGenres = async () => {
    return fetchGenres();
};
