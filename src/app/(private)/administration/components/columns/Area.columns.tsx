import type { Area } from "@/app/(private)/area/validations/area.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"
import { useCancelArea } from "@/app/(private)/area/hooks/useCancelArea"
import { CancelAdmin } from "../cancel/CancelAdmin"
import { Can } from "@/permissions/can"
import { Role } from "@/permissions/roles"
import { DialogArea } from "../dialog/DialogArea"
import { EditAdmin } from "../edit/EditAdmin"

const columnSize = { flex: 1, minWidth: 160 }

function CancelAreaCell({ row }: { row: Area }) {
    const { mutateAsync, isPending } = useCancelArea()

    return (
        <Can roleUser={[Role.OWNER, Role.ADMIN]}>
            {(hasPermission) => (
                <CancelAdmin
                    entity="área"
                    name={row.name}
                    disabled={!hasPermission || !row.isActive}
                    isPending={isPending}
                    onConfirm={() => mutateAsync(row.id)}
                />
            )}
        </Can>
    )
}

export const areaColumns: GridColDef<Area>[] = [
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
            <EditAdmin entity="área" name={row.name}>
                <DialogArea />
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
        renderCell: ({ row }) => <CancelAreaCell row={row} />,
    },
]
