"use client"

import { FormField } from "@/app/(private)/components"
import { PositionSelect } from "@/app/(private)/position/components/PositionSelect"
import { SectorSelect } from "@/app/(private)/sector/components/SectorSelect"
import { Input, Stack } from "@chakra-ui/react"
import { FormProvider, useForm } from "react-hook-form"

export const DialogOperator = () => {

    const form = useForm<{ areaId: string; positionId: string; sectorId: string }>({
        defaultValues: { areaId: "", positionId: "", sectorId: "" },
    })

    return (
        <Stack   maxW="350px">
            <FormField label="Nome do operador" isRequired>
                <Input size={'xs'} name="name" placeholder="João Gomes" required />
            </FormField>
            <FormProvider {...form}>
                <PositionSelect />
                <SectorSelect />
            </FormProvider>
        </Stack>
    )
}
