import type { Pagination } from "@/app/shared/types/api.response"
import type { OperatorsResponse } from "../validations/operator.types";

export async function getOperators(pagination?: Pagination): Promise<OperatorsResponse> {
    const query = pagination ? `?page=${pagination.page}&limit=${pagination.limit}` : ""
    const response = await fetch(`/api/operator/get${query}`)
    const data: OperatorsResponse = await response.json();

    if (!response.ok) {
        throw new Error(data?.message || "Erro ao buscar operadores");
    }

    return data;
}
