import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { Pagination } from "@/app/shared/types/api.response"
import { getUsers } from "../service/user.get.service"
import type { UsersResponse } from "../validations/user.types"

export function useGetUsers(pagination?: Pagination) {
    return useQuery<UsersResponse>({
        queryKey: ["user", pagination],
        staleTime: 10 * 60_000,
        gcTime: 10 * 60_000,
        queryFn: () => getUsers(pagination),
        placeholderData: keepPreviousData,
    })
}
