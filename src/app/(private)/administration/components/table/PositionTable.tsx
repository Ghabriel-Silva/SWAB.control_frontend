import { useState } from "react"
import { useGetPositions } from "@/app/(private)/position/hooks/useGetPositions"
import { positionColumns } from "../columns/Position.columns"
import { AdminTable } from "./AdminTable"

export function PositionTable({ title }: { title: string }) {
    const [pagination, setPagination] = useState({ page: 1, limit: 10 })
    const { data, isFetching, error } = useGetPositions(pagination)

    return (
        <AdminTable
            title={title}
            paginationMode={data?.meta ? "server" : "client"}
            rowCount={data?.meta?.total}
            onPaginationModelChange={({ page, pageSize }) => {
                if (data?.meta) setPagination({ page: page + 1, limit: pageSize })
            }}
            columns={positionColumns}
            rows={data?.data ?? []}
            loading={isFetching}
            error={error?.message}
        />
    )
}
