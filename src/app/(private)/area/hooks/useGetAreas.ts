import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { Pagination } from "@/app/shared/types/api.response"
import { getAreas } from "../service/area.get.service"
import type { AreasResponse } from "../validations/area.types"

export function useGetAreas(pagination?: Pagination) {
    return useQuery<AreasResponse>({
        queryKey: ["area", pagination],
        staleTime: 10 * 60_000,
        gcTime: 10 * 60_000,
        queryFn: () => getAreas(pagination),
        placeholderData: keepPreviousData,
    })
}
