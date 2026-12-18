import { useState } from "react"
import { Box, Text } from "@chakra-ui/react"
import { DataGrid, type DataGridProps, type GridValidRowModel } from "@mui/x-data-grid"
import { ptBR } from "@mui/x-data-grid/locales"
import { FullScreenLoading } from "@/app/(private)/components/ui/FullScreenLoading"
import { StatEmpaty } from "@/app/(private)/components/ui/StatEmpaty"
//gridValidRowModel é um tipo genérico que representa uma linha válida no DataGrid.
type AdminTableProps<T extends GridValidRowModel> = Pick<DataGridProps<T>,
    "rows" | "columns" | "loading" | "paginationMode" | "rowCount" | "onPaginationModelChange"
> & {
    title: string
    error?: string,
    isLoading?: boolean
}

export function AdminTable<T extends GridValidRowModel>({
    title,
    error,
    loading: Loading,
    onPaginationModelChange,
    ...gridProps
}: AdminTableProps<T>) {
    const [model, setModel] = useState({ page: 0, pageSize: 10 })


    if (Loading) {
        return <FullScreenLoading />
    }

    function StatEmpityF() {
        return (
            <StatEmpaty
                title="Nenhum registro encontrado"
                description={error ?? "Não há dados disponíveis para exibir no momento."}
            />
        )
    }
    return (
        <Box display="flex" flexDirection="column" h="100%" w="100%">
            <Text mb="2">{title}</Text>
            <Box flex="1" minH="0" w="100%">
                <DataGrid
                    {...gridProps}
                    disableColumnSorting
                    aria-label={title}
                    localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
                    showToolbar
                    disableColumnMenu
                    disableColumnResize
                    disableColumnFilter
                    hideFooterSelectedRowCount
                    pageSizeOptions={[10, 20, 50, 100]}
                    paginationModel={model}
                    onPaginationModelChange={(next, details) => {
                        const page = next.pageSize === model.pageSize ? next.page : 0
                        const updated = { page, pageSize: next.pageSize }
                        setModel(updated)
                        onPaginationModelChange?.(updated, details)
                    }}
                    sx={{ fontSize: "12px" }}
                    slots={{
                        noRowsOverlay: StatEmpityF,
                        noResultsOverlay: StatEmpityF,
                    }}
                />
            </Box>
        </Box>
    )
}
