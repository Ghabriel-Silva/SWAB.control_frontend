import type { Pagination } from "@/app/shared/types/api.response"
import type { UsersResponse } from "../validations/user.types"

export async function getUsers(pagination?: Pagination): Promise<UsersResponse> {
    const query = pagination ? `?page=${pagination.page}&limit=${pagination.limit}` : ""
    const response = await fetch(`/api/user${query}`)
    const data: UsersResponse = await response.json()

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Erro ao buscar usuários")
    }

    return data
}
