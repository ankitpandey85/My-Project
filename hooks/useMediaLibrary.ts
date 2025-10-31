


import { useState, useEffect, useCallback, useRef } from 'react';

interface MediaItem {
    file_name: string;
    file_url: string;
    category: string;
}

export const mediaTypeFilters = ['all', 'image', 'video', 'document', 'audio'] as const;
export type MediaTypeFilter = typeof mediaTypeFilters[number];

export const useMediaLibrary = (isOpen: boolean, initialTypeFilter: MediaTypeFilter = 'all') => {
    const [media, setMedia] = useState<MediaItem[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('');
    const [typeFilter, setTypeFilter] = useState<MediaTypeFilter>(initialTypeFilter);
    const [categories, setCategories] = useState<string[]>([]);
    const pageSize = 20;
    const loaderRef = useRef<HTMLDivElement>(null);
    
    const isFetching = useRef(false);
    const pageRef = useRef(1);

    const fetchMediaLogic = async (isLoadMore = false, forceReset = false) => {
        if (isFetching.current) return;
        
        const isNewSearch = !isLoadMore || forceReset;
        if (isNewSearch) {
            pageRef.current = 1;
        }

        if (isLoadMore && !hasMore) {
            return;
        }

        isFetching.current = true;
        setIsLoading(true);

        const currentPageForFetch = pageRef.current;

        try {
            const url = `/api/method/frappe_whatsapp.canned_messages.get_whatsapp_media`;
            
            const body: {
                category: string;
                name: string;
                page: number;
                page_size: number;
                sort_by: string;
                media_type: string;
            } = {
                category: category,
                name: searchTerm,
                page: currentPageForFetch,
                page_size: pageSize,
                sort_by: '',
                media_type: '',
            };

            if (typeFilter === 'image') {
                body.media_type = 'Image';
            } else if (typeFilter === 'video') {
                body.media_type = 'Video';
            } else if (typeFilter === 'document') {
                body.media_type = 'Document';
            } else if (typeFilter === 'audio') {
                body.media_type = 'Audio';
            }

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': 'token 3addeebe5506fc4:b2d0ffcdf8744e4',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();

            const responseData = data.data?.media;
            const newMedia: MediaItem[] = Array.isArray(responseData) ? responseData.map((item: any) => ({
                file_name: item.title || item.name || 'Untitled',
                file_url: item.media,
                category: item.category || 'Uncategorized',
            })) : [];
            
            setMedia(prev => isNewSearch ? newMedia : [...prev, ...newMedia]);
            setHasMore(newMedia.length === pageSize);
            
            if (newMedia.length > 0) {
                pageRef.current = currentPageForFetch + 1;
            }

            if (isNewSearch && data.data?.categories) {
                 setCategories(Array.isArray(data.data.categories) ? data.data.categories.sort() : []);
            }

        } catch (error) {
            console.error("Failed to fetch media:", error);
            if (isNewSearch) setMedia([]);
        } finally {
            setIsLoading(false);
            isFetching.current = false;
        }
    };
    
    const fetchMediaRef = useRef(fetchMediaLogic);
    useEffect(() => {
        fetchMediaRef.current = fetchMediaLogic;
    });

    const fetchMedia = useCallback((isLoadMore = false, forceReset = false) => {
        fetchMediaRef.current(isLoadMore, forceReset);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handler = setTimeout(() => {
            if (searchTerm.length === 0 || searchTerm.length >= 3) {
                fetchMedia(false, true); // Force reset on any filter change
            } else if (searchTerm.length > 0 && searchTerm.length < 3) {
                // Clear results if search term is too short but don't fetch
                setMedia([]);
                setHasMore(false);
            }
        }, 500);
        return () => clearTimeout(handler);
    }, [searchTerm, category, typeFilter, isOpen, fetchMedia]);

    useEffect(() => {
        if (!isOpen) return;

        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting && hasMore && !isLoading) {
                    fetchMedia(true);
                }
            },
            { threshold: 1.0 }
        );

        const currentLoader = loaderRef.current;
        if (currentLoader) {
            observer.observe(currentLoader);
        }

        return () => {
            if (currentLoader) {
                observer.unobserve(currentLoader);
            }
        };
    }, [hasMore, isLoading, isOpen, fetchMedia]);
    
    useEffect(() => {
        if (isOpen) {
            setTypeFilter(initialTypeFilter);
        } else {
            setMedia([]);
            pageRef.current = 1;
            setHasMore(true);
            setSearchTerm('');
            setCategory('');
            setTypeFilter('all');
            setCategories([]);
        }
    }, [isOpen, initialTypeFilter]);

    return {
        media,
        isLoading,
        hasMore,
        categories,
        searchTerm,
        setSearchTerm,
        category,
        setCategory,
        typeFilter,
        setTypeFilter,
        loaderRef,
        fetchMedia,
    };
};
