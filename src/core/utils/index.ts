export const generateId = (): string => {
    return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
};

export const formatDate = (dateString: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

export const validateRequired = (value: string): boolean => {
    return value.trim().length > 0;
};
