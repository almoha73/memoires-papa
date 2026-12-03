import { useState, useEffect } from 'react';

let cachedData = null;
let inFlightPromise = null;

export function resetTimelineCache() {
    cachedData = null;
    inFlightPromise = null;
}

function fetchTimelineJson() {
    if (cachedData) {
        return Promise.resolve(cachedData);
    }
    if (!inFlightPromise) {
        inFlightPromise = fetch('/data/timeline.json')
            .then(res => {
                if (!res.ok) throw new Error('Failed to load timeline data');
                return res.json();
            })
            .then(json => {
                cachedData = json;
                inFlightPromise = null;
                return json;
            })
            .catch(err => {
                inFlightPromise = null;
                throw err;
            });
    }
    return inFlightPromise;
}

export function useTimelineData() {
    const [data, setData] = useState(cachedData);
    const [loading, setLoading] = useState(!cachedData);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (cachedData) {
            setData(cachedData);
            setLoading(false);
            return;
        }

        let isMounted = true;
        fetchTimelineJson()
            .then(json => {
                if (isMounted) {
                    setData(json);
                    setLoading(false);
                }
            })
            .catch(err => {
                console.error('Error loading timeline data:', err);
                if (isMounted) {
                    setError(err);
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return { data, loading, error };
}
