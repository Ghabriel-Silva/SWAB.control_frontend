import { cookies } from "next/headers"

export async function POST(req: Request) {
    const token = (await cookies()).get("token")?.value

    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/position`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            cache: "no-store",
            body: JSON.stringify(await req.json()),
        })

        return Response.json(await response.json(), { status: response.status })
    } catch {
        return Response.json({ message: "Servidor indisponível" }, { status: 500 })
    }
}
