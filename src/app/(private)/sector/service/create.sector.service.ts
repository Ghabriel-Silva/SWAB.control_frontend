import type { ApiResponse } from "@/app/shared/types/api.response"
import type { Sector, SectorsResponse } from "../validations/sector.types"
import type { CreateSectorType } from "../validations/schemas/create.sector.schema"

export async function createSector(data: CreateSectorType): Promise<SectorsResponse> {
    const response = await fetch("/api/sector/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao criar setor")
    }

    return result as SectorsResponse
}
