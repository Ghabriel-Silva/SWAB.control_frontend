import type { ApiResponse } from "@/app/shared/types/api.response"
import type { User } from "../validations/user.types"
import type { UpdateUserType } from "../validations/schemas/update.user.schema"

type UpdatedUser = Pick<User, "id" | "name" | "email">

export async function updateUser(id: string, data: UpdateUserType): Promise<ApiResponse<UpdatedUser>> {
    const response = await fetch(`/api/user/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(result?.message || "Erro ao atualizar usuário")
    }

    return result as ApiResponse<UpdatedUser>
}
