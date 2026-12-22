import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdateSectorType } from "../validations/schemas/update.sector.schema"
import { updateSector } from "../service/update.sector.service"

export function useUpdateSector() {
    const queryClient = useQueryClient()
    return useMutation<
        ApiResponse<boolean>,
        Error,
        { id: string; data: UpdateSectorType }
    >({
        mutationFn: ({ id, data }) => updateSector(id, data),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: ["sector"],
        }),
    })
}
