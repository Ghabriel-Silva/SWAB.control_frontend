import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { User } from "../validations/user.types"
import type { UpdateUserType } from "../validations/schemas/update.user.schema"
import { updateUser } from "../service/update.user.service"

type UpdatedUser = Pick<User, "id" | "name" | "email">

export function useUpdateUser() {
    const queryClient = useQueryClient()
    return useMutation<
        ApiResponse<UpdatedUser>,
        Error,
        { id: string; data: UpdateUserType }
    >({
        mutationFn: ({ id, data }) => updateUser(id, data),
        onSuccess: () => queryClient.invalidateQueries({
            queryKey: ["user"],
        }),
    })
}
