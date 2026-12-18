import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { Area, AreasResponse } from "../validations/area.types"
import type { CreateAreaType } from "../validations/schemas/create.area.schema"
import { createArea } from "../service/create.area.service"

export function useCreateArea() {
    const queryClient = useQueryClient()

    return useMutation<AreasResponse, Error, CreateAreaType>({
        mutationFn: createArea,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["area"] }),
    })
}
