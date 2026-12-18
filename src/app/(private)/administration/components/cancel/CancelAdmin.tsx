"use client"

import { Button, CloseButton, Dialog, IconButton, Portal } from "@chakra-ui/react"
import { useState } from "react"
import { toaster } from "@/components/ui/toaster"
import { FiTrash2 } from "react-icons/fi"

type CancelAdminProps = {
    entity: string
    name: string
    onConfirm: () => Promise<{ message: string }>
    isPending: boolean
    disabled?: boolean
}

export const CancelAdmin = ({ entity, name, onConfirm, isPending, disabled }: CancelAdminProps) => {
    const [open, setOpen] = useState(false)

    async function handleConfirm() {
        if (disabled || isPending) return

        try {
            const result = await onConfirm()
            toaster.create({ type: "success", title: result.message || "Registro desativado" })
            setOpen(false)
        } catch (error) {
            toaster.create({
                type: "error",
                title: error instanceof Error ? error.message : "Erro ao desativar registro",
            })
        }
    }

    return (
        <Dialog.Root role="alertdialog" open={open} onOpenChange={({ open }) => setOpen(open)}>
            <Dialog.Trigger asChild>
                <IconButton
                    disabled={disabled}
                    type="button"
                    aria-label={`Desativar ${entity} ${name}`}
                    variant="ghost"
                    colorPalette="red"
                    size="xs"
                >
                    <FiTrash2 />
                </IconButton>
            </Dialog.Trigger>
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title>Desativar {entity}</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                            <Dialog.Description>
                                Deseja desativar <strong>{name}</strong>?
                            </Dialog.Description>
                        </Dialog.Body>
                        <Dialog.Footer>
                            <Dialog.ActionTrigger asChild>
                                <Button type="button" variant="outline">Cancelar</Button>
                            </Dialog.ActionTrigger>
                            <Button
                                type="button"
                                colorPalette="red"
                                disabled={disabled || isPending}
                                loading={isPending}
                                onClick={handleConfirm}
                            >
                                Desativar
                            </Button>
                        </Dialog.Footer>
                        <Dialog.CloseTrigger asChild>
                            <CloseButton size="sm" aria-label="Fechar" />
                        </Dialog.CloseTrigger>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}
