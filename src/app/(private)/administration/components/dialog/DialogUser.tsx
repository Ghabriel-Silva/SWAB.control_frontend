import { Field, Input } from "@chakra-ui/react"

export const DialogUser = () => (
    <Field.Root required>
        <Field.Label>Nome do usuário</Field.Label>
        <Input name="name" required />
    </Field.Root>
)
