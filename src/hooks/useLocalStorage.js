import { useEffect, useState } from 'react';

function readStoredValue(key, initialValue)
{
    try{
        const storedValue = window.localStorage.getItem(key);

        if(storedValue === null)
        {
            return { value: initialValue, error: false};
        }

        return { value: JSON.parse(storedValue), error: false };
    } catch {
        return { value: initialValue, error: true };
    }
}

function useLocalStorage(key, initialValue)
{
    const [initialRead] = useState(() => readStoredValue(key, initialValue));

    const [value, setValue] = useState(initialRead.value);

    useEffect(() => {
        try{
            window.localStorage.setItem(key, JSON.stringify(value));
        }
        catch{
            // Storage can be full or blocked, the app keeps working in memory
        }
    }, [key, value]);

    return [value, setValue, initialRead.error];
}

export default useLocalStorage;