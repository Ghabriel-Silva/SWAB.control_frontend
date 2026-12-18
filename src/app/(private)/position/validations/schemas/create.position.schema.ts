import * as yup from "yup"

export const createPositionSchema = yup.object({
    name: yup
        .string()
        .trim()
        .min(1, "Informe o nome")
        .max(255, "O nome deve conter no máximo 255 caracteres")
        .required("O nome é obrigatório"),
})

export type CreatePositionType = yup.InferType<typeof createPositionSchema>
