import { useState } from "react"
import { useGetOperators } from "@/app/(private)/operator/hooks/useGetOperators"
import { operatorColumns } from "../columns/operator.columns"
import { AdminTable } from "./AdminTable"

type OperatorTableProps = {
    title: string
    createdNames?: string[]
}

export function OperatorTable({ title}: OperatorTableProps) {
    //chamo o hook para pegar os operadores do backend
    const [pagination, setPagination] = useState({ page: 1, limit: 10 })
    const { data, isFetching, error } = useGetOperators(pagination)

    return (
        <AdminTable
            title={title}
            paginationMode={data?.meta ? "server" : "client"}
            rowCount={data?.meta?.total}
            onPaginationModelChange={({ page, pageSize }) => {
                if (data?.meta) setPagination({ page: page + 1, limit: pageSize })
            }}
            columns={operatorColumns}
            rows={data?.data ?? []}
            loading={isFetching}
            error={error?.message}
        />
    )
}
