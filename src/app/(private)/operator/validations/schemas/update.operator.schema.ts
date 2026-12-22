import * as yup from "yup"

export const updateOperatorSchema = yup.object({
    name: yup
        .string()
        .min(5, "O nome deve conter no mínimo 5 caracteres")
        .max(50, "O nome deve conter no máximo 50 caracteres")
        .optional(),
    position: yup
        .string()
        .uuid("Cargo inválido")
        .optional(),
    sector: yup
        .string()
        .uuid("Setor inválido")
        .optional(),
    isActive: yup
        .boolean()
        .optional(),
})

export type UpdateOperatorType = yup.InferType<typeof updateOperatorSchema>
