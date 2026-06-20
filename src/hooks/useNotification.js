import { useState, useCallback, useRef, useEffect } from 'react';

export function useNotification() {
    const [notification, setNotification] = useState(null);
    const timeoutRef = useRef(null);

    const showNotification = useCallback((message) => {
        // restart the timer so a new message is not cleared early by the previous one
        clearTimeout(timeoutRef.current);
        setNotification(message);
        timeoutRef.current = setTimeout(() => {
            setNotification(null);
        }, 3000);
    }, []);

    useEffect(() => () => clearTimeout(timeoutRef.current), []);

    return { notification, showNotification };
}
