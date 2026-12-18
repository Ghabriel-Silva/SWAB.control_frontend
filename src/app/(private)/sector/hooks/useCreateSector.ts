import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { SectorsResponse } from "../validations/sector.types"
import type { CreateSectorType } from "../validations/schemas/create.sector.schema"
import { createSector } from "../service/create.sector.service"

export function useCreateSector() {
    const queryClient = useQueryClient()

    return useMutation<SectorsResponse, Error, CreateSectorType>({
        mutationFn: createSector,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sector"] }),
    })
}
