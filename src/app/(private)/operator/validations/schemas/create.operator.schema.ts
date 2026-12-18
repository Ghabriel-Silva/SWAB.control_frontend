import * as yup from "yup"

export const createOperatorSchema = yup.object({
    name: yup
        .string()
        .min(5, "O nome deve conter no mínimo 5 caracteres")
        .max(50, "O nome deve conter no máximo 50 caracteres")
        .required("O nome é obrigatório"),
    position: yup
        .string()
        .uuid("Cargo inválido")
        .required("Cargo é obrigatório"),
    sector: yup
        .string()
        .uuid("Setor inválido")
        .required("Setor é obrigatório"),
})

export type CreateOperatorType = yup.InferType<typeof createOperatorSchema>
