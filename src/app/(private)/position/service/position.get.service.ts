import type { Pagination } from "@/app/shared/types/api.response"
import type { PositionsResponse } from "../validations/position.types";

export async function getPositions(pagination?: Pagination): Promise<PositionsResponse> {
    const query = pagination ? `?page=${pagination.page}&limit=${pagination.limit}` : ""
    const response = await fetch(`/api/position${query}`)
    const data: PositionsResponse = await response.json()

    if (!response.ok) {
        throw new Error(data?.message || "Erro ao buscar cargos")
    }

    return data;
}
