import type { ApiResponse } from "@/app/shared/types/api.response"
import type { CreateOperatorType } from "../validations/schemas/create.operator.schema"

export async function createOperator(data: CreateOperatorType): Promise<ApiResponse<boolean>> {
    const response = await fetch("/api/operator/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao criar operador")
    }

    return result as ApiResponse<boolean>
}
