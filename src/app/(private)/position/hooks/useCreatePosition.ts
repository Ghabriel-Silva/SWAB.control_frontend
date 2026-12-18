import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { PositionsResponse} from "../validations/position.types"
import type { CreatePositionType } from "../validations/schemas/create.position.schema"
import { createPosition } from "../service/create.position.service"

export function useCreatePosition() {
    const queryClient = useQueryClient()

    return useMutation<PositionsResponse, Error, CreatePositionType>({
        mutationFn: createPosition,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["position"] }),
    })
}
