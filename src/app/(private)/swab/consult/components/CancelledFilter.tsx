import { GenericSelect } from "@/app/(private)/components";

const options = [
    {
        label: "Todos",
        value: "all"
    },
    {
        label: "Sim",
        value: "true"
    },
    {
        label: "Não",
        value: "false"
    },
]

export function CancelledFilter() {
    return <GenericSelect
        name="isCancelled"
        label="Cancelado"
        options={options}
    />
}
