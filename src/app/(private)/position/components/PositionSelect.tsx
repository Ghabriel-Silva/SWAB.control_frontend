"use client";

import { GenericSelect } from "@/app/(private)/components";
import { useGetPositions } from "../hooks/useGetPositions";

export function PositionSelect() {
    const { data: response, isPending, error } = useGetPositions()
    const items = response?.data ?? []

    return (
        <GenericSelect
            name="positionId"
            label="Cargo"
            options={items.map(({ id, name }) => ({ label: name, value: id }))}
            disabled={isPending || items.length === 0}
            placeholder={isPending ? "Carregando cargos..." : items.length ? "Selecione um cargo" : "Nenhum cargo disponível"}
            error={error?.message}
        />
    );
}
