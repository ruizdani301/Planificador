export function formatDate(date: string): string {
    const dateObj = new Date(date);
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: "numeric"
    };
    return new Intl.DateTimeFormat('es-ES', options).format(dateObj);
}