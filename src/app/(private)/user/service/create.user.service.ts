import type { ApiResponse } from "@/app/shared/types/api.response"
import type { User } from "../validations/user.types"
import type { CreateUserType } from "../validations/schemas/create.user.schema"

type CreatedUser = Pick<User, "id" | "name" | "email">

export async function createUser(data: CreateUserType): Promise<ApiResponse<CreatedUser>> {
    const response = await fetch("/api/user/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao criar usuário")
    }

    return result as ApiResponse<CreatedUser>
}
