import { cookies } from "next/headers"

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const token = (await cookies()).get("token")?.value
    if (!token) return Response.json({ message: "Não autenticado" }, { status: 401 })

    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/operator/${encodeURIComponent(id)}`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(await req.json()),
                cache: "no-store",
            }
        )

        return Response.json(await response.json(), { status: response.status })
    } catch {
        return Response.json({ message: "Servidor indisponível" }, { status: 500 })
    }
}
