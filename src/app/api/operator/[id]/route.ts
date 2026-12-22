import { cookies } from "next/headers"

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const token = (await cookies()).get("token")?.value
    const { id } = await params

    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/operator/${encodeURIComponent(id)}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    ...(token && { Authorization: `Bearer ${token}` }),
                },
                cache: "no-store",
                body: JSON.stringify(await req.json()),
            },
        )

        return Response.json(await response.json(), { status: response.status })
    } catch {
        return Response.json({ message: "Servidor indisponível" }, { status: 500 })
    }
}
