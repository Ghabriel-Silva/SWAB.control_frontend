import { GenericSelect } from "@/app/(private)/components";
import { useGetAreas } from "../hooks/useGetAreas";

export function AreaSelect() {
    const { data: response, isPending, error } = useGetAreas()
    const areas = response?.data ?? [];

    return (
        <GenericSelect
            name="areaId"
            label="Área"
            options={areas.map(({ id, name }) => ({ label: name, value: id }))}
            disabled={isPending || (!!error && areas.length === 0)}
            placeholder={isPending ? "Carregando áreas..." : areas.length ? "Todas" : "Nenhuma área disponível"}
            error={error?.message}
        />
    )
}
