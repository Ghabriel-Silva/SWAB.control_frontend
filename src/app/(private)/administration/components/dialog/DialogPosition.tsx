import { Field, Input } from "@chakra-ui/react"

export const DialogPosition = () => (
    <Field.Root required>
        <Field.Label>Nome da posição</Field.Label>
        <Input name="name" required />
    </Field.Root>
)
