export default function Formatter(tanggal: string): string {
    const date = new Date(tanggal)
    return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric", 
        month: "long",
        year: "numeric",
    }).format(date)
}