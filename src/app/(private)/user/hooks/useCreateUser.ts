import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ApiResponse } from "@/app/shared/types/api.response"
import type { User } from "../validations/user.types"
import type { CreateUserType } from "../validations/schemas/create.user.schema"
import { createUser } from "../service/create.user.service"

type CreatedUser = Pick<User, "id" | "name" | "email">

export function useCreateUser() {
    const queryClient = useQueryClient()

    return useMutation<ApiResponse<CreatedUser>, Error, CreateUserType>({
        mutationFn: createUser,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user"] }),
    })
}
