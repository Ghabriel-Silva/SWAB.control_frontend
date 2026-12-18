import type { ApiResponse } from "@/app/shared/types/api.response"

export async function cancelOperator(id: string): Promise<ApiResponse<boolean>> {
    const response = await fetch(`/api/operator/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: false }),
    })
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result?.message || "Erro ao desativar operador")
    }

    return result
}
