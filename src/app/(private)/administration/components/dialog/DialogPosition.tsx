"use client"

import { useCreatePosition } from "@/app/(private)/position/hooks/useCreatePosition"
import { createPositionSchema, type CreatePositionType } from "@/app/(private)/position/validations/schemas/create.position.schema"
import { FormField } from "@/app/(private)/components"
import { toaster } from "@/components/ui/toaster"
import { yupResolver } from "@hookform/resolvers/yup"
import { Input } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

interface DialogPositionProps {
    formId?: string
    onSuccess?: () => void
}

export const DialogPosition = ({ formId = "create-position-form", onSuccess }: DialogPositionProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreatePositionType>({
        resolver: yupResolver(createPositionSchema),
    })
    const { mutate, isPending } = useCreatePosition()

    const onSubmit = (data: CreatePositionType) => {
        mutate(data, {
            onSuccess: (response) => {
                toaster.create({
                    title: "Sucesso",
                    description: response.message || "Cargo criado com sucesso",
                    type: "success",
                    duration: 4000,
                    closable: true,
                })
                onSuccess?.()
            },
            onError: (error) => toaster.create({
                title: "Erro",
                description: error.message || "Erro inesperado ao criar cargo",
                type: "error",
                duration: 4000,
                closable: true,
            }),
        })
    }

    return (
        <form id={formId} noValidate onSubmit={handleSubmit(onSubmit)}>
            <FormField
                label="Nome do cargo"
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
