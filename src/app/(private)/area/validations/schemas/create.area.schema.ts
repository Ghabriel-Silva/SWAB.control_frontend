import * as yup from "yup"

export const createAreaSchema = yup.object({
    name: yup
        .string()
        .trim()
        .min(1, "Informe o nome")
        .max(100, "O nome deve conter no máximo 100 caracteres")
        .required("O nome é obrigatório"),
})

export type CreateAreaType = yup.InferType<typeof createAreaSchema>
