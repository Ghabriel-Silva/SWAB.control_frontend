"use client";

import { GenericSelect } from "@/app/(private)/components";
import { useGetPositions } from "../hooks/useGetPositions";

interface PositionSelectProps {
    name?: string
    error?: string
    isRequired?: boolean
    label?: string
}

export function PositionSelect({ name = "positionId", error, isRequired, label = "Cargo" }: PositionSelectProps) {
    const { data: response, isPending, error: queryError } = useGetPositions()
    const items = response?.data ?? []

    return (
        <GenericSelect
            isRequired={isRequired}
            name={name}
            label={label}
            options={items.map(({ id, name }) => ({ label: name, value: id }))}
            disabled={isPending || items.length === 0}
            placeholder={isPending ? "Carregando cargos..." : items.length ? "Selecione um cargo" : "Nenhum cargo disponível"}
            error={error ?? queryError?.message}
        />
    );
}
