import type { ApiResponse, Meta } from "@/app/shared/types/api.response"
import type { Role } from "@/permissions/roles"

export interface User {
    id: string
    name: string
    email: string
    role: Role
    isActive: boolean
    createdAt: string
    updatedAt: string
    sector: { id: string; name: string } | null
    position: { id: string; name: string } | null
}

export interface UsersResponse extends Omit<ApiResponse<User[]>, "meta"> {
    meta: Meta | null
}
