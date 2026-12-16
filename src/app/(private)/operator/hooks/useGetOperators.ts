import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { Pagination } from "@/app/shared/types/api.response"
import { getOperators } from "../service/operator.get.service"
import type { OperatorsResponse } from "../validations/operator.types"

export function useGetOperators(pagination?: Pagination) {
    return useQuery<OperatorsResponse>({
        queryKey: ["operator", pagination],
        staleTime: 10 * 60_000,
        gcTime: 10 * 60_000,
        queryFn: () => getOperators(pagination),
        placeholderData: keepPreviousData,
    })
}
