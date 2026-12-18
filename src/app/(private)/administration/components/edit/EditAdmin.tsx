"use client"

import { Button, CloseButton, Dialog, IconButton, Portal } from "@chakra-ui/react"
import type { ReactNode } from "react"
import { FiEdit2 } from "react-icons/fi"

type EditAdminProps = {
    entity: string
    name: string
    children: ReactNode
    disabled?: boolean
}

export const EditAdmin = ({ entity, name, children, disabled }: EditAdminProps) => (
    <Dialog.Root lazyMount unmountOnExit>
        <Dialog.Trigger asChild>
            <IconButton
                disabled={disabled}
                type="button"
                aria-label={`Editar ${entity} ${name}`}
                variant="ghost"
                colorPalette="blue"
                size="xs"
            >
                <FiEdit2 />
            </IconButton>
        </Dialog.Trigger>
        <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
                <Dialog.Content>
                    <Dialog.Header>
                        <Dialog.Title>Editar {entity} — {name}</Dialog.Title>
                    </Dialog.Header>
                    <Dialog.Body>{children}</Dialog.Body>
                    <Dialog.Footer>
                        <Dialog.ActionTrigger asChild>
                            <Button type="button" variant="outline">Fechar</Button>
                        </Dialog.ActionTrigger>
                    </Dialog.Footer>
                    <Dialog.CloseTrigger asChild>
                        <CloseButton size="sm" aria-label="Fechar" />
                    </Dialog.CloseTrigger>
                </Dialog.Content>
            </Dialog.Positioner>
        </Portal>
    </Dialog.Root>
)
