import * as yup from "yup"

export const updateSectorSchema = yup.object({
    name: yup
        .string()
        .trim()
        .min(1, "Informe o nome")
        .max(100, "O nome deve conter no máximo 100 caracteres")
        .optional(),
    isActive: yup
        .boolean()
        .optional(),
})

export type UpdateSectorType = yup.InferType<typeof updateSectorSchema>
