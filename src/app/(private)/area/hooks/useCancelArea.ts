import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cancelArea } from "../service/cancel.area.service"

export function useCancelArea() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: cancelArea,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["area"] }),
    })
}
