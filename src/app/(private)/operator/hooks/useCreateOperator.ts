import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { CreateOperatorType } from "../validations/schemas/create.operator.schema"
import { createOperator } from "../service/create.operator.service"

export function useCreateOperator() {
    const queryClient = useQueryClient()

    return useMutation<ApiResponse<boolean>, Error, CreateOperatorType>({
        mutationFn: createOperator,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["operator"] }),
    })
}
