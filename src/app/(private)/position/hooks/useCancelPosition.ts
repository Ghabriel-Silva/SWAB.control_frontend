import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cancelPosition } from "../service/cancel.position.service"

export function useCancelPosition() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: cancelPosition,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["position"] }),
    })
}
