import * as yup from "yup"

export const updatePositionSchema = yup.object({
    name: yup
        .string()
        .trim()
        .min(1, "Informe o nome")
        .max(255, "O nome deve conter no máximo 255 caracteres")
        .optional(),
    isActive: yup
        .boolean()
        .optional(),
})

export type UpdatePositionType = yup.InferType<typeof updatePositionSchema>
