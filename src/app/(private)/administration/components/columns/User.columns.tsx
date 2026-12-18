import type { User } from "@/app/(private)/user/validations/user.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Role } from "@/permissions/roles"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"
import { useCancelUser } from "@/app/(private)/user/hooks/useCancelUser"
import { CancelAdmin } from "../cancel/CancelAdmin"
import { DialogUser } from "../dialog/DialogUser"
import { EditAdmin } from "../edit/EditAdmin"
import { Can } from "@/permissions/can"

const columnSize = { flex: 1, minWidth: 100 }

const profiles = {
    [Role.OWNER]: { label: "Admin Master", color: "purple" },
    [Role.ADMIN]: { label: "Administrador", color: "blue" },
    [Role.LAB]: { label: "Laboratório", color: "green" },
    [Role.PRODUCTION]: { label: "Produção", color: "orange" },
}

const managementRolesByTarget: Record<Role, Role[]> = {
    [Role.OWNER]: [Role.OWNER],
    [Role.ADMIN]: [Role.OWNER],
    [Role.LAB]: [Role.OWNER, Role.ADMIN],
    [Role.PRODUCTION]: [Role.OWNER, Role.ADMIN],
}

function CancelUserCell({ row }: { row: User }) {
    const { mutateAsync, isPending } = useCancelUser()

    return (
        <Can roleUser={managementRolesByTarget[row.role] ?? []}>
            {(hasPermission) => (
                <CancelAdmin
                    entity="usuário"
                    name={row.name}
                    disabled={!hasPermission || !row.isActive}
                    isPending={isPending}
                    onConfirm={() => mutateAsync(row.id)}
                />
            )}
        </Can>
    )
}

export const userColumns: GridColDef<User>[] = [
    {
        field: "name",
        headerName: "Nome",
        ...columnSize,
        valueGetter: (_, row) => capitalizeWords(row.name),
    },
    {
        field: "email",
        headerName: "E-mail",
        ...columnSize,
    },
    {
        field: "role",
        headerName: "Perfil",
        ...columnSize,
        valueGetter: (_, row) => profiles[row.role]?.label ?? row.role,
        renderCell: ({ row, value }) => (
            <Badge colorPalette={profiles[row.role]?.color ?? "gray"}>{value}</Badge>
        ),
    },
    {
        field: "sector",
        headerName: "Setor",
        ...columnSize,
        valueGetter: (_, row) => capitalizeWords(row.sector?.name ?? "—"),
    },
    {
        field: "position",
        headerName: "Cargo",
        ...columnSize,
        valueGetter: (_, row) => capitalizeWords(row.position?.name ?? "—"),
    },
    {
        field: "isActive",
        headerName: "Status",
        ...columnSize,
        valueGetter: (_, row) => row.isActive ? "Ativo" : "Inativo",
        renderCell: ({ row, value }) => (
            <Badge colorPalette={row.isActive ? "green" : "red"}>{value}</Badge>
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
            <Can roleUser={managementRolesByTarget[row.role] ?? []}>
                {(hasPermission) => (
                    <EditAdmin entity="usuário" name={row.name} disabled={!hasPermission}>
                        <DialogUser />
                    </EditAdmin>
                )}
            </Can>
        ),
    },
    {
        field: "delete",
        headerName: "Desativar",
        width: 80,
        align: "center",
        headerAlign: "center",
        disableExport: true,
        renderCell: ({ row }) => <CancelUserCell row={row} />,
    },
]
