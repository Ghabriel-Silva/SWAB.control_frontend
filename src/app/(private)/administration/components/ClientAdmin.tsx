"use client"

import { Box, Button, Dialog, Flex, Portal } from "@chakra-ui/react"
import { useId, useState } from "react"
import { AreaTable } from "./table/AreaTable"
import { OperatorTable } from "./table/OperatorTable"
import { SectorTable } from "./table/SectorTable"
import { PositionTable } from "./table/PositionTable"
import { UserTable } from "./table/UserTable"
import { SelectPage, type AdminSection } from "./SelectPage"
import { DialogArea } from "./dialog/DialogArea"
import { DialogOperator } from "./dialog/DialogOperator"
import { DialogPosition } from "./dialog/DialogPosition"
import { DialogSector } from "./dialog/DialogSector"
import { DialogUser } from "./dialog/DialogUser"

const sections = {
    operator: { title: "Operadores", entity: "operador" },
    area: { title: "Áreas", entity: "área" },
    sector: { title: "Setores", entity: "setor" },
    position: { title: "Posições", entity: "posição" },
    user: { title: "Usuários", entity: "usuário" },
} satisfies Record<AdminSection, { title: string; entity: string }>

export const ClientAdmin = () => {
    //Armazena qual seção está selecionada atualmente
    const [activeSection, setActiveSection] = useState<AdminSection>("operator")

    //estado para armazenar os nomes criados dinamicamente para cada seção tudo opcional
    const [createdNames, setCreatedNames] = useState<Partial<Record<AdminSection, string[]>>>({})

    //estado para controlar a abertura do modal de criação de novos itens
    const [createOpen, setCreateOpen] = useState(false)

    const createFormId = useId()

    //pego todas informações com  base no estado por exemplo
    // selecionei operadores... desestruturo para as variaveis subsequentes
    const { title, entity } = sections[activeSection]
    const createLabel = `Criar ${entity}`


    return (
        <Flex direction="column" w="100%" h="100%">
            <Flex align="center" justify="space-between" wrap="wrap" gap="3">

                <SelectPage activeSection={activeSection} onSelect={setActiveSection} />

                <Dialog.Root
                    size={"xs"}
                    open={createOpen}
                    onOpenChange={({ open }) => setCreateOpen(open)}
                    unmountOnExit
                >
                    <Dialog.Trigger asChild>
                        <Button size="sm" colorPalette="blue" ms="auto">{createLabel}</Button>
                    </Dialog.Trigger>
                    <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner>
                            <Dialog.Content>
                                <Dialog.Header>
                                    <Dialog.Title>{createLabel}</Dialog.Title>
                                </Dialog.Header>
                                <Dialog.Body>
                                    {activeSection === "operator" &&
                                        <DialogOperator formId={createFormId} onSuccess={() => setCreateOpen(false)}
                                        />}
                                    {activeSection === "area" &&
                                        <DialogArea formId={createFormId} onSuccess={() => setCreateOpen(false)}
                                        />}
                                    {activeSection === "sector" &&
                                        <DialogSector formId={createFormId} onSuccess={() => setCreateOpen(false)}
                                        />}
                                    {activeSection === "position" &&
                                        <DialogPosition formId={createFormId} onSuccess={() => setCreateOpen(false)}
                                        />}
                                    {activeSection === "user" &&
                                        <DialogUser formId={createFormId} onSuccess={() => setCreateOpen(false)}
                                        />}
                                </Dialog.Body>
                                <Dialog.Footer>
                                    <Dialog.ActionTrigger asChild>
                                        <Button variant="outline">Cancelar</Button>
                                    </Dialog.ActionTrigger>
                                    <Button type="submit" form={createFormId} colorPalette="blue">Criar</Button>
                                </Dialog.Footer>
                            </Dialog.Content>
                        </Dialog.Positioner>
                    </Portal>
                </Dialog.Root>
            </Flex>

            <Box as="section" id="admin-content" aria-label="Conteúdo da administração" mt="4" flex="1" minH="0">
                {activeSection === "operator" && (
                    <OperatorTable title={title} createdNames={createdNames.operator} />
                )}
                {activeSection === "area" && <AreaTable title={title} />}
                {activeSection === "sector" && <SectorTable title={title} />}
                {activeSection === "position" && <PositionTable title={title} />}
                {activeSection === "user" && <UserTable title={title} />}
            </Box>

        </Flex>
    )
}
