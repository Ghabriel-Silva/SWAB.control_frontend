import { useState } from "react"
import { useGetSectors } from "@/app/(private)/sector/hooks/useGetSectors"
import { sectorColumns } from "../columns/Sector.columns"
import { AdminTable } from "./AdminTable"

export function SectorTable({ title }: { title: string }) {
    const [pagination, setPagination] = useState({ page: 1, limit: 10 })
    const { data, isFetching, error } = useGetSectors(pagination)

    return (
        <AdminTable
            title={title}
            paginationMode={data?.meta ? "server" : "client"}
            rowCount={data?.meta?.total}
            onPaginationModelChange={({ page, pageSize }) => {
                if (data?.meta) setPagination({ page: page + 1, limit: pageSize })
            }}
            columns={sectorColumns}
            rows={data?.data ?? []}
            loading={isFetching}
            error={error?.message}
        />
    )
}
