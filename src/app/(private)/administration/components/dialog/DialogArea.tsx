"use client"

import { useCreateArea } from "@/app/(private)/area/hooks/useCreateArea"
import { createAreaSchema, type CreateAreaType } from "@/app/(private)/area/validations/schemas/create.area.schema"
import { FormField } from "@/app/(private)/components"
import { toaster } from "@/components/ui/toaster"
import { yupResolver } from "@hookform/resolvers/yup"
import { Input } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

interface DialogAreaProps {
    formId?: string
    onSuccess?: () => void
}

export const DialogArea = ({ formId = "create-area-form", onSuccess }: DialogAreaProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateAreaType>({
        resolver: yupResolver(createAreaSchema),
    })
    const { mutate, isPending } = useCreateArea()

    const onSubmit = (data: CreateAreaType) => {
        mutate(data, {
            onSuccess: (response) => {
                toaster.create({
                    title: "Sucesso",
                    description: response.message || "Área criada com sucesso",
                    type: "success",
                    duration: 4000,
                    closable: true,
                })
                onSuccess?.()
            },
            onError: (error) => toaster.create({
                title: "Erro",
                description: error.message || "Erro inesperado ao criar área",
                type: "error",
                duration: 4000,
                closable: true,
            }),
        })
    }

    return (
        <form id={formId} noValidate onSubmit={handleSubmit(onSubmit)}>
            <FormField
                label="Nome da área"
                isRequired
                error={errors.name?.message}
            >
                <Input
                    size="xs"
                    placeholder="Nome da área"
                    disabled={isPending}
                    {...register("name")}
                />
            </FormField>
        </form>
    )
}
