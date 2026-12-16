import { format, isValid, parseISO } from "date-fns"

export function formatDate(
    value?: string | Date | null,
    pattern = "dd/MM/yyyy HH:mm"
): string {
    if (!value) return "—"

    const date = typeof value === "string"
        ? parseISO(value)
        : value

    return isValid(date) ? format(date, pattern) : "—"
}