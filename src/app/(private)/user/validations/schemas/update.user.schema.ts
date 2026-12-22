import * as yup from "yup"
import { Role as UserRole } from "@/permissions/roles"

type UpdatableUserRole = typeof UserRole.ADMIN | typeof UserRole.LAB | typeof UserRole.PRODUCTION

export const updateUserSchema = yup.object({
    name: yup
        .string()
        .optional(),
    email: yup
        .string()
        .email("Informe um e-mail válido")
        .optional(),
    password: yup
        .string()
        .min(6, "A senha deve ter no mínimo 6 caracteres")
        .optional(),
    role: yup
        .mixed<UpdatableUserRole>()
        .oneOf(
            [UserRole.ADMIN, UserRole.LAB, UserRole.PRODUCTION],
            "Perfil inválido",
        )
        .optional(),
    sectorId: yup
        .string()
        .uuid("Setor inválido")
        .optional(),
    isActive: yup
        .boolean()
        .optional(),
})

export type UpdateUserType = yup.InferType<typeof updateUserSchema>
