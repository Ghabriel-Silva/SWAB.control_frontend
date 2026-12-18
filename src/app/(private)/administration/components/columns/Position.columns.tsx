import type { Position } from "@/app/(private)/position/validations/position.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"
import { useCancelPosition } from "@/app/(private)/position/hooks/useCancelPosition"
import { CancelAdmin } from "../cancel/CancelAdmin"
import { Can } from "@/permissions/can"
import { Role } from "@/permissions/roles"
import { DialogPosition } from "../dialog/DialogPosition"
import { EditAdmin } from "../edit/EditAdmin"

const columnSize = { flex: 1, minWidth: 160 }

function CancelPositionCell({ row }: { row: Position }) {
    const { mutateAsync, isPending } = useCancelPosition()

    return (
        <Can roleUser={[Role.OWNER, Role.ADMIN]}>
            {(hasPermission) => (
                <CancelAdmin
                    entity="cargo"
                    name={row.name}
                    disabled={!hasPermission || !row.isActive}
                    isPending={isPending}
                    onConfirm={() => mutateAsync(row.id)}
                />
            )}
        </Can>
    )
}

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
    {
        field: "edit",
        headerName: "Editar",
        width: 80,
        align: "center",
        headerAlign: "center",
        disableExport: true,
        renderCell: ({ row }) => (
            <EditAdmin entity="cargo" name={row.name}>
                <DialogPosition />
            </EditAdmin>
        ),
    },
    {
        field: "delete",
        headerName: "Desativar",
        width: 80,
        align: "center",
        headerAlign: "center",
        disableExport: true,
        renderCell: ({ row }) => <CancelPositionCell row={row} />,
    },
]
