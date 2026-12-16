import type { Operator } from "@/app/(private)/operator/validations/operator.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"

export type OperatorRow = Pick<Operator, "id" | "name"> &
    Partial<Pick<Operator, "sector" | "position" | "isActive" | "createdAt" | "updatedAt">>


export const operatorColumns: GridColDef<OperatorRow>[] = [
    {
        field: "name",
        headerName: "Nome",
        flex: 1,
        minWidth: 170,
        valueGetter: (_, row) => capitalizeWords(row.name ?? "—"),
    },
    {
        field: "position",
        headerName: "Cargo",
        flex: 1,
        minWidth: 130,
        valueGetter: (_, row) => capitalizeWords(row.position?.name ?? "—"),
    },
    {
        field: "sector",
        headerName: "Setor",
        flex: 1,
        minWidth: 130,
        valueGetter: (_, row) => capitalizeWords(row.sector?.name ?? "—"),
    },

    {
        field: "isActive",
        headerName: "Status",
        width: 110,
        valueGetter: (_, row) => row.isActive == null ? "—" : row.isActive ? "Ativo" : "Inativo",
        renderCell: ({ row, value }) => {
            if (row.isActive == null) return "—"
            return (
                <Badge colorPalette={row.isActive ? "green" : "red"}>
                    {value}
                </Badge>
            )
        },
    },
    {
        field: "createdAt",
        headerName: "Criado em",
        width: 160,
        valueFormatter: (value) => formatDate(value),

    },
    {
        field: "updatedAt",
        headerName: "Atualizado em",
        width: 160,
        valueFormatter: (value) => formatDate(value),
    },
]
