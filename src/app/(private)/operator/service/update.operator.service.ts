import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdateOperatorType } from "../validations/schemas/update.operator.schema"

export async function updateOperator(id: string, data: UpdateOperatorType): Promise<ApiResponse<boolean>> {
    const response = await fetch(`/api/operator/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(result?.message || "Erro ao atualizar operador")
    }

    return result as ApiResponse<boolean>
}
