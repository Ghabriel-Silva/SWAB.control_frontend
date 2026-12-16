import { Breadcrumb } from "@chakra-ui/react"
import { Fragment } from "react"

const sections = [
    { id: "operator", label: "Operadores" },
    { id: "area", label: "Áreas" },
    { id: "sector", label: "Setores" },
    { id: "position", label: "Posições" },
    { id: "user", label: "Usuários" },
] as const

export type AdminSection = (typeof sections)[number]["id"]

type SelectPageProps = {
    activeSection: AdminSection
    onSelect: (section: AdminSection) => void
}

export const SelectPage = ({ activeSection, onSelect }: SelectPageProps) => {
    return (
        <Breadcrumb.Root aria-label="Seções da administração">
            <Breadcrumb.List>
                {sections.map(({ id, label }, index) => (
                    <Fragment key={id}>
                        {index > 0 && <Breadcrumb.Separator />}
                        <Breadcrumb.Item >
                            <Breadcrumb.Link asChild
                                cursor={activeSection === id ? '' : 'pointer'}
                            color={activeSection === id ? 'blue' : ""}
                            >
                            <button
                                type="button"
                                onClick={() => onSelect(id)}
                            >
                                {label}
                            </button>
                        </Breadcrumb.Link>
                    </Breadcrumb.Item>
                    </Fragment>
                ))}
        </Breadcrumb.List>
        </Breadcrumb.Root >
    )
}
