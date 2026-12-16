import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { Pagination } from "@/app/shared/types/api.response"
import { getSectors } from "../service/sector.get.service"
import type { SectorsResponse } from "../validations/sector.types"

export function useGetSectors(pagination?: Pagination) {
    return useQuery<SectorsResponse>({
        queryKey: ["sector", pagination],
        staleTime: 10 * 60_000,
        gcTime: 10 * 60_000,
        queryFn: () => getSectors(pagination),
        placeholderData: keepPreviousData,
    })
}
