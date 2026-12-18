import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cancelOperator } from "../service/cancel.operator.service"

export function useCancelOperator() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: cancelOperator,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["operator"] }),
    })
}
