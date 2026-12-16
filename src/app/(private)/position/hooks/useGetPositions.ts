import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { Pagination } from "@/app/shared/types/api.response"
import { getPositions } from "../service/position.get.service"
import type { PositionsResponse } from "../validations/position.types"

export function useGetPositions(pagination?: Pagination) {
    return useQuery<PositionsResponse>({
        queryKey: ["position", pagination],
        staleTime: 10 * 60_000,
        gcTime: 10 * 60_000,
        queryFn: () => getPositions(pagination),
        placeholderData: keepPreviousData,
    })
}
