import type { AreasResponse } from "../validations/area.types"
import type { CreateAreaType } from "../validations/schemas/create.area.schema"

export async function createArea(data: CreateAreaType): Promise<AreasResponse> {
    const response = await fetch("/api/area/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao criar área")
    }

    return result as AreasResponse
}
