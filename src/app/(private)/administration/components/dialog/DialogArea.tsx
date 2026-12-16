import { Field, Input } from "@chakra-ui/react"

export const DialogArea = () => (
    <Field.Root required>
        <Field.Label>Nome da área</Field.Label>
        <Input name="name" required />
    </Field.Root>
)
