import type { User } from "@/app/(private)/user/validations/user.types"
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords"
import { formatDate } from "@/app/shared/utils/formatDate"
import { Role } from "@/permissions/roles"
import { Badge } from "@chakra-ui/react"
import type { GridColDef } from "@mui/x-data-grid"

const profiles = {
    [Role.OWNER]: { label: "Admin Master", color: "purple" },
    [Role.ADMIN]: { label: "Administrador", color: "blue" },
    [Role.LAB]: { label: "Laboratório", color: "green" },
    [Role.PRODUCTION]: { label: "Produção", color: "orange" },
}

export const userColumns: GridColDef<User>[] = [
    {
        field: "name",
        headerName: "Nome",
        flex: 1,
        minWidth: 170,
        valueGetter: (_, row) => capitalizeWords(row.name),
    },
    { field: "email", headerName: "E-mail", flex: 1, minWidth: 200 },
    {
        field: "role",
        headerName: "Perfil",
        width: 140,
        valueGetter: (_, row) => profiles[row.role]?.label ?? row.role,
        renderCell: ({ row, value }) => (
            <Badge colorPalette={profiles[row.role]?.color ?? "gray"}>{value}</Badge>
        ),
    },
    {
        field: "sector",
        headerName: "Setor",
        flex: 1,
        minWidth: 130,
        valueGetter: (_, row) => capitalizeWords(row.sector?.name ?? "—"),
    },
    {
        field: "position",
        headerName: "Cargo",
        flex: 1,
        minWidth: 130,
        valueGetter: (_, row) => capitalizeWords(row.position?.name ?? "—"),
    },
    {
        field: "isActive",
        headerName: "Status",
        width: 110,
        valueGetter: (_, row) => row.isActive ? "Ativo" : "Inativo",
        renderCell: ({ row, value }) => (
            <Badge colorPalette={row.isActive ? "green" : "red"}>{value}</Badge>
        ),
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
