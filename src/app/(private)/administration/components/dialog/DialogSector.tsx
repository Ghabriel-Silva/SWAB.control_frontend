import { Field, Input } from "@chakra-ui/react"

export const DialogSector = () => (
    <Field.Root required>
        <Field.Label>Nome do setor</Field.Label>
        <Input name="name" required />
    </Field.Root>
)
