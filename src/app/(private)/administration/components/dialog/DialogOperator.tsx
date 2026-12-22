"use client"

import { useCreateOperator } from "@/app/(private)/operator/hooks/useCreateOperator"
import { createOperatorSchema, type CreateOperatorType } from "@/app/(private)/operator/validations/schemas/create.operator.schema"
import { FormField } from "@/app/(private)/components"
import { PositionSelect } from "@/app/(private)/position/components/PositionSelect"
import { SectorSelect } from "@/app/(private)/sector/components/SectorSelect"
import { toaster } from "@/components/ui/toaster"
import { yupResolver } from "@hookform/resolvers/yup"
import { Input, Stack } from "@chakra-ui/react"
import { FormProvider, useForm } from "react-hook-form"

interface DialogOperatorProps {
    formId?: string
    onSuccess?: () => void
}

export const DialogOperator = ({ formId = "create-operator-form", onSuccess }: DialogOperatorProps) => {
    const form = useForm<CreateOperatorType>({
        resolver: yupResolver(createOperatorSchema),
        defaultValues: { name: "", position: "", sector: "" },
    })
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form
    const { mutate, isPending } = useCreateOperator()

    const onSubmit = (data: CreateOperatorType) => {
        mutate(data, {
            onSuccess: (response) => {
                toaster.create({
                    title: "Sucesso",
                    description: response.message || "Operador criado com sucesso",
                    type: "success",
                    duration: 4000,
                    closable: true,
                })
                onSuccess?.()
            },
            onError: (error) => toaster.create({
                title: "Erro",
                description: error.message || "Erro inesperado ao criar operador",
                type: "error",
                duration: 4000,
                closable: true,
            }),
        })
    }

    return (
        <FormProvider {...form}>
            <form id={formId} noValidate onSubmit={handleSubmit(onSubmit)}>
                <Stack maxW="350px">
                    <FormField
                        label="Nome do operador"
                        isRequired
                        error={errors.name?.message}
                    >
                        <Input
                            size="xs"
                            placeholder="João Gomes"
                            disabled={isPending}
                            {...register("name")}
                        />
                    </FormField>
                    <PositionSelect
                        label="Cargo"
                        name="position"
                        error={errors.position?.message}
                        isRequired
                    />
                    <SectorSelect
                        label="Setor"
                        name="sector"
                        error={errors.sector?.message}
                        isRequired
                    />
                </Stack>
            </form>
        </FormProvider>
    )
}
