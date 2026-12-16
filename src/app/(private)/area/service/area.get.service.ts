import type { Pagination } from "@/app/shared/types/api.response"
import type { AreasResponse } from "../validations/area.types";

export async function getAreas(pagination?: Pagination): Promise<AreasResponse> {
    const query = pagination ? `?page=${pagination.page}&limit=${pagination.limit}` : ""
    const response = await fetch(`/api/area${query}`)
    const data: AreasResponse = await response.json()

    if (!response.ok) {
        throw new Error(data?.message || "Erro ao buscar áreas")
    }

    return data;
}
