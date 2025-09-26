import { useState, useEffect } from "react";

export const useStorage = (key) => {
    const [localDate, setLocalDate] = useState(() => {
        try {
            const date = localStorage.getItem(key);
            return date ? JSON.parse(date) : [] ;
        } catch (error) {
            console.error(`Ошибка получения данных из localStorage: ${error}`);
            return [];
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(localDate));
        } catch (error) {
            console.error('Ошибка при записи в localStorage:', error);
        }
    }, [key, localDate]);

    const changeStorage = (obj) => {
        setLocalDate(prev => [...prev, obj]);
    }

    return [localDate, changeStorage];
}