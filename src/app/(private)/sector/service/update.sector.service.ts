import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdateSectorType } from "../validations/schemas/update.sector.schema"

export async function updateSector(id: string, data: UpdateSectorType): Promise<ApiResponse<boolean>> {
    const response = await fetch(`/api/sector/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(result?.message || "Erro ao atualizar setor")
    }

    return result as ApiResponse<boolean>
}
