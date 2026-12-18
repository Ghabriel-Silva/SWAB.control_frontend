import type { Operator } from "@/app/(private)/operator/validations/operator.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"
import { useCancelOperator } from "@/app/(private)/operator/hooks/useCancelOperator"
import { CancelAdmin } from "../cancel/CancelAdmin"
import { DialogOperator } from "../dialog/DialogOperator"
import { EditAdmin } from "../edit/EditAdmin"
import { Can } from "@/permissions/can"
import { Role } from "@/permissions/roles"

export type OperatorRow = Pick<Operator, "id" | "name"> &
    Partial<Pick<Operator, "sector" | "position" | "isActive" | "createdAt" | "updatedAt">>


function CancelOperatorCell({ row }: { row: OperatorRow }) {
    const { mutateAsync, isPending } = useCancelOperator()

    return (
        <Can roleUser={[Role.OWNER, Role.ADMIN]}>
            {(hasPermission) => (
                <CancelAdmin
                    entity="operador"
                    name={row.name}
                    disabled={!hasPermission || !row.isActive}
                    isPending={isPending}
                    onConfirm={() => mutateAsync(row.id)}
                />
            )}
        </Can>
    )
}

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
    {
        field: "edit",
        headerName: "Editar",
        width: 80,
        align: "center",
        headerAlign: "center",
        disableExport: true,
        renderCell: ({ row }) => (
            <EditAdmin entity="operador" name={row.name}>
                <DialogOperator />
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
        renderCell: ({ row }) => <CancelOperatorCell row={row} />,
    },
]
