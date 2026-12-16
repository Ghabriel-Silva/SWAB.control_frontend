import type { Pagination } from "@/app/shared/types/api.response"
import type { SectorsResponse } from "../validations/sector.types";

export async function getSectors(pagination?: Pagination): Promise<SectorsResponse> {
    const query = pagination ? `?page=${pagination.page}&limit=${pagination.limit}` : ""
    const response = await fetch(`/api/sector${query}`)
    const data: SectorsResponse = await response.json()

    if (!response.ok) {
        throw new Error(data?.message || "Erro ao buscar setores")
    }

    return data;
}
