"use client"

import { useCreateSector } from "@/app/(private)/sector/hooks/useCreateSector"
import { createSectorSchema, type CreateSectorType } from "@/app/(private)/sector/validations/schemas/create.sector.schema"
import { FormField } from "@/app/(private)/components"
import { toaster } from "@/components/ui/toaster"
import { yupResolver } from "@hookform/resolvers/yup"
import { Input } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

interface DialogSectorProps {
    formId?: string
    onSuccess?: () => void
}

export const DialogSector = ({ formId = "create-sector-form", onSuccess }: DialogSectorProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateSectorType>({
        resolver: yupResolver(createSectorSchema),
    })
    const { mutate, isPending } = useCreateSector()

    const onSubmit = (data: CreateSectorType) => {
        mutate(data, {
            onSuccess: (response) => {
                toaster.create({
                    title: "Sucesso",
                    description: response.message || "Setor criado com sucesso",
                    type: "success",
                    duration: 4000,
                    closable: true,
                })
                onSuccess?.()
            },
            onError: (error) => toaster.create({
                title: "Erro",
                description: error.message || "Erro inesperado ao criar setor",
                type: "error",
                duration: 4000,
                closable: true,
            }),
        })
    }

    return (
        <form id={formId} noValidate onSubmit={handleSubmit(onSubmit)}>
            <FormField
                label="Nome do setor"
                isRequired
                error={errors.name?.message}
            >
                <Input
                    size="xs"
                    disabled={isPending}
                    {...register("name")}
                />
            </FormField>
        </form>
    )
}
