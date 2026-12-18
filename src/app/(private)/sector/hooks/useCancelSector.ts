import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cancelSector } from "../service/cancel.sector.service"

export function useCancelSector() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: cancelSector,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sector"] }),
    })
}
