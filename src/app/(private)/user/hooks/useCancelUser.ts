import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cancelUser } from "../service/cancel.user.service"

export function useCancelUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: cancelUser,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user"] }),
    })
}
