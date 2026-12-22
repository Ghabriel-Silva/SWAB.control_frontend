import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdatePositionType } from "../validations/schemas/update.position.schema"

export async function updatePosition(id: string, data: UpdatePositionType): Promise<ApiResponse<boolean>> {
    const response = await fetch(`/api/position/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(result?.message || "Erro ao atualizar cargo")
    }

    return result as ApiResponse<boolean>
}
