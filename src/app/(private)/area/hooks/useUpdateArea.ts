import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdateAreaType } from "../validations/schemas/update.area.schema"
import { updateArea } from "../service/update.area.service"

export function useUpdateArea() {
    const queryClient = useQueryClient()
    return useMutation<
        ApiResponse<boolean>,
        Error,
        { id: string; data: UpdateAreaType }
    >({
        mutationFn: ({ id, data }) => updateArea(id, data),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: ["area"],
        }),
    })
}
