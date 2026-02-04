import { useState, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';

export const useSiteContent = () => {
    const [content, setContent] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const { data, error } = await supabase
                    .from('site_settings')
                    .select('*');

                if (error) {
                    console.error('Error fetching site content:', error);
                    return;
                }

                if (data) {
                    // Convert array [{key: 'k', value: 'v'}] to object {k: 'v'}
                    const contentMap = {};
                    data.forEach(item => {
                        contentMap[item.key] = item.value;
                    });
                    setContent(contentMap);
                }
            } catch (err) {
                console.error('Unexpected error fetching content:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchContent();
    }, []);

    const getContent = (key, defaultValue) => {
        return content[key] !== undefined ? content[key] : defaultValue;
    };

    return { content, getContent, loading };
};
