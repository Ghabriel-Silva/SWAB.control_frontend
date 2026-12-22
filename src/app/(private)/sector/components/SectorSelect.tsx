"use client";

import { GenericSelect } from "@/app/(private)/components";
import { useGetSectors } from "../hooks/useGetSectors";

interface SectorSelectProps {
    name?: string
    error?: string
    isRequired?: boolean,
    label?: string
}
export function SectorSelect({
    name = "sectorId",
    error,
    isRequired,
    label = "Setor"
}: SectorSelectProps) {
    const { data: response, isPending, error: queryError } = useGetSectors();
    const items = response?.data ?? []

    return (
        <GenericSelect
            isRequired={isRequired}
            name={name}
            label={label}
            options={items.map(({ id, name }) => ({ label: name, value: id }))}
            disabled={isPending || items.length === 0}
            placeholder={isPending ? "Carregando setores..." : items.length ? "Selecione um setor" : "Nenhum setor disponível"}
            error={error ?? queryError?.message}
        />
    );
}
