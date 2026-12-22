import * as yup from "yup"
import { Role as UserRole } from "@/permissions/roles"

type CreatableUserRole =
    | typeof UserRole.ADMIN
    | typeof UserRole.LAB
    | typeof UserRole.PRODUCTION

export const createUserSchema = yup.object({
    name: yup
        .string()
        .required("O nome é obrigatório"),
    email: yup
        .string()
        .email("Informe um e-mail válido")
        .required("O e-mail é obrigatório"),
    password: yup
        .string()
        .min(6, "A senha deve ter no mínimo 6 caracteres")
        .required("A senha é obrigatória"),
    role: yup
        .mixed<CreatableUserRole>()
        .oneOf(
            [UserRole.ADMIN, UserRole.LAB, UserRole.PRODUCTION],
            "Perfil inválido",
        )
        .required("O perfil é obrigatório"),
    sectorId: yup
        .string()
        .transform((value) => value === "" ? undefined : value)
        .uuid("Setor inválido")
        .when("role", {
            is: (role: CreatableUserRole) =>
                role === UserRole.LAB || role === UserRole.PRODUCTION,
            then: (schema) => schema.required("O setor é obrigatório"),
            otherwise: (schema) => schema.optional(),
        }),
})
.stripUnknown()

export type CreateUserType = yup.InferType<typeof createUserSchema>
