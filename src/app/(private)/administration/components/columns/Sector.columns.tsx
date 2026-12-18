import type { Sector } from "@/app/(private)/sector/validations/sector.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"
import { useCancelSector } from "@/app/(private)/sector/hooks/useCancelSector"
import { CancelAdmin } from "../cancel/CancelAdmin"
import { Can } from "@/permissions/can"
import { Role } from "@/permissions/roles"
import { DialogSector } from "../dialog/DialogSector"
import { EditAdmin } from "../edit/EditAdmin"

const columnSize = { flex: 1, minWidth: 160 }

function CancelSectorCell({ row }: { row: Sector }) {
    const { mutateAsync, isPending } = useCancelSector()

    return (
        <Can roleUser={[Role.OWNER, Role.ADMIN]}>
            {(hasPermission) => (
                <CancelAdmin
                    entity="setor"
                    name={row.name}
                    disabled={!hasPermission || !row.isActive}
                    isPending={isPending}
                    onConfirm={() => mutateAsync(row.id)}
                />
            )}
        </Can>
    )
}

export const sectorColumns: GridColDef<Sector>[] = [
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
        valueGetter: (_, row) => row.isActive ? "Ativo" : "Inativo",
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
            <EditAdmin entity="setor" name={row.name}>
                <DialogSector />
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
        renderCell: ({ row }) => <CancelSectorCell row={row} />,
    },
]
