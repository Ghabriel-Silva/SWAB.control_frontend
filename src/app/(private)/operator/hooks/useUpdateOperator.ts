import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { UpdateOperatorType } from "../validations/schemas/update.operator.schema"
import { updateOperator } from "../service/update.operator.service"

export function useUpdateOperator() {
    const queryClient = useQueryClient()
    return useMutation<
        ApiResponse<boolean>,
        Error,
        { id: string; data: UpdateOperatorType }
    >({
        mutationFn: ({ id, data }) => updateOperator(id, data),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: ["operator"],
        }),
    })
}
