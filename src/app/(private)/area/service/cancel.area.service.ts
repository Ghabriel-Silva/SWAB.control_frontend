import type { ApiResponse } from "@/app/shared/types/api.response"

export async function cancelArea(id: string): Promise<ApiResponse<boolean>> {
    const response = await fetch(`/api/area/${encodeURIComponent(id)}/cancel`, {
        method: "PATCH",
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao desativar área")
    }

    return result
}
