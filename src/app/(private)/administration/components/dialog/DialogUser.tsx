"use client"

import { useCreateUser } from "@/app/(private)/user/hooks/useCreateUser"
import {
    createUserSchema,
    type CreateUserType,
} from "@/app/(private)/user/validations/schemas/create.user.schema"
import { FormField, GenericSelect } from "@/app/(private)/components"
import { SectorSelect } from "@/app/(private)/sector/components/SectorSelect"
import { toaster } from "@/components/ui/toaster"
import { yupResolver } from "@hookform/resolvers/yup"
import { Stack } from "@chakra-ui/react"
import { FormProvider, useForm, useWatch } from "react-hook-form"
import { Role } from "@/permissions/roles"
import { PasswordInput } from "@/components/ui/password-input"
import { Input } from "@chakra-ui/react"

interface DialogUserProps {
    formId?: string
    onSuccess?: () => void
}

type UserFormValues = {
    name: string
    email: string
    password: string
    role: Role.ADMIN | Role.LAB | Role.PRODUCTION
    sectorId: string | undefined
}

export const DialogUser = ({ formId = "create-user-form", onSuccess }: DialogUserProps) => {
    const form = useForm<UserFormValues, unknown, CreateUserType>({
        resolver: yupResolver(createUserSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: Role.ADMIN,
            sectorId: "",
        },
    })
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = form
    const role = useWatch({ control, name: "role" })
    const { mutate, isPending } = useCreateUser()

    const onSubmit = (data: CreateUserType) => {
        const userData = data.role === Role.ADMIN
            ? {
                name: data.name,
                email: data.email,
                password: data.password,
                role: data.role,
            }
            : data

        mutate(userData as CreateUserType, {
            onSuccess: (response) => {
                toaster.create({
                    title: "Sucesso",
                    description: response.message || "Usuário criado com sucesso",
                    type: "success",
                    duration: 4000,
                    closable: true,
                })
                onSuccess?.()
            },
            onError: (error) => toaster.create({
                title: "Erro",
                description: error.message || "Erro inesperado ao criar usuário",
                type: "error",
                duration: 4000,
                closable: true,
            }),
        })
    }

    return (
        <FormProvider {...form}>
            <form id={formId} noValidate onSubmit={handleSubmit(onSubmit)}>
                <Stack gap="3">
                    <FormField
                        label="Nome do usuário"
                        isRequired
                        error={errors.name?.message}
                    >
                        <Input
                            size="xs"
                            disabled={isPending}
                            {...register("name")}
                        />
                    </FormField>
                    <FormField
                        label="E-mail"
                        isRequired
                        error={errors.email?.message}
                    >
                        <Input
                            size="xs"
                            type="email"
                            disabled={isPending}
                            {...register("email")}
                        />
                    </FormField>
                    <FormField
                        label="Senha"
                        isRequired
                        error={errors.password?.message}
                    >
                        <PasswordInput
                            size="xs"
                            disabled={isPending}
                            {...register("password")}
                        />
                    </FormField>
                    <GenericSelect
                        isRequired
                        name="role"
                        label="Perfil"
                        disabled={isPending}
                        options={[
                            { label: "Administrador", value: Role.ADMIN },
                            { label: "Laboratório", value: Role.LAB },
                            { label: "Produção", value: Role.PRODUCTION },
                        ]}
                        error={errors.role?.message}
                    />
                    {(role === Role.LAB || role === Role.PRODUCTION) && (
                        <SectorSelect
                            error={errors.sectorId?.message}
                            isRequired
                        />
                    )}
                </Stack>
            </form>
        </FormProvider>
    )
}
