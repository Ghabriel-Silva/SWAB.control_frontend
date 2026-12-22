import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdatePositionType } from "../validations/schemas/update.position.schema"
import { updatePosition } from "../service/update.position.service"

export function useUpdatePosition() {
    const queryClient = useQueryClient()
    return useMutation<
        ApiResponse<boolean>,
        Error,
        { id: string; data: UpdatePositionType }
    >({
        mutationFn: ({ id, data }) => updatePosition(id, data),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: ["position"],
        }),
    })
}
