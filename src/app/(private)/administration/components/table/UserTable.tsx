import { useState } from "react"
import { useGetUsers } from "@/app/(private)/user/hooks/useGetUsers"
import { userColumns } from "../columns/User.columns"
import { AdminTable } from "./AdminTable"

export function UserTable({ title }: { title: string }) {
    const [pagination, setPagination] = useState({ page: 1, limit: 10 })
    const { data, isFetching, error } = useGetUsers(pagination)

    return (
        <AdminTable
            title={title}
            paginationMode={data?.meta ? "server" : "client"}
            rowCount={data?.meta?.total}
            onPaginationModelChange={({ page, pageSize }) => {
                if (data?.meta) setPagination({ page: page + 1, limit: pageSize })
            }}
            columns={userColumns}
            rows={data?.data ?? []}
            loading={isFetching}
            error={error?.message}
        />
    )
}
