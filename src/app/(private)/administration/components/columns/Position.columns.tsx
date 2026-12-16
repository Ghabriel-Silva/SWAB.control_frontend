import type { Position } from "@/app/(private)/position/validations/position.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"

const columnSize = { flex: 1, minWidth: 160 }

export const positionColumns: GridColDef<Position>[] = [
    {
        field: "name",
        headerName: "Nome",
        ...columnSize,
        valueGetter: (_, row) => capitalizeWords(row.name ?? "—"),
    },
    {
        field: "isActive",
        headerName: "Status",
        ...columnSize,
        valueGetter: (_, row) => row.isActive ? "Ativa" : "Inativa",
        renderCell: ({ row, value }) => (
            <Badge colorPalette={row.isActive ? "green" : "red"}>
                {value}
            </Badge>
        ),
    },
    {
        field: "createdAt",
        headerName: "Criado em",
        ...columnSize,
        valueFormatter: (value) => formatDate(value),
    },
    {
        field: "updatedAt",
        headerName: "Atualizado em",
        ...columnSize,
        valueFormatter: (value) => formatDate(value),
    },
]
