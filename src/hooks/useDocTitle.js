import { useEffect } from 'react';

const useDocTitle = (title) => {
    useEffect(() => {
        if (title) {
            document.title = `${title} - SonicWave`;
        } else {
            document.title = 'SonicWave | The Perfect Audio Store';
        }
    }, [title]);

    return null;
};

export default useDocTitle;
