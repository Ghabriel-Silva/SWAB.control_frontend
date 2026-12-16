"use client";

import { GenericSelect } from "@/app/(private)/components";
import { useGetSectors } from "../hooks/useGetSectors";

export function SectorSelect() {
    const { data: response, isPending, error } = useGetSectors();
    const items = response?.data ?? []

    return (
        <GenericSelect
            name="sectorId"
            label="Setor"
            options={items.map(({ id, name }) => ({ label: name, value: id }))}
            disabled={isPending || items.length === 0}
            placeholder={isPending ? "Carregando setores..." : items.length ? "Selecione um setor" : "Nenhum setor disponível"}
            error={error?.message}
        />
    );
}
