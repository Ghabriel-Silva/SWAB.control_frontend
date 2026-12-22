import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdateAreaType } from "../validations/schemas/update.area.schema"

export async function updateArea(id: string, data: UpdateAreaType): Promise<ApiResponse<boolean>> {
    const response = await fetch(`/api/area/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(result?.message || "Erro ao atualizar área")
    }

    return result as ApiResponse<boolean>
}
