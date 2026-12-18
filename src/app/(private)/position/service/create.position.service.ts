import type { PositionsResponse } from "../validations/position.types"
import type { CreatePositionType } from "../validations/schemas/create.position.schema"

export async function createPosition(data: CreatePositionType): Promise<PositionsResponse> {
    const response = await fetch("/api/position/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao criar cargo")
    }

    return result as PositionsResponse
}
