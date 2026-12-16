import { useState } from "react"
import { useGetAreas } from "@/app/(private)/area/hooks/useGetAreas"
import { areaColumns } from "../columns/Area.columns"
import { AdminTable } from "./AdminTable"

export function AreaTable({ title }: { title: string }) {
    const [pagination, setPagination] = useState({ page: 1, limit: 10 })
    const { data, isFetching, error } = useGetAreas(pagination)

    return (
        <AdminTable
            title={title}
            paginationMode={data?.meta ? "server" : "client"}
            rowCount={data?.meta?.total}
            onPaginationModelChange={({ page, pageSize }) => {
                if (data?.meta) setPagination({ page: page + 1, limit: pageSize })
            }}
            columns={areaColumns}
            rows={data?.data ?? []}
            loading={isFetching}
            error={error?.message}
        />
    )
}
