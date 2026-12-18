import { Badge } from "@chakra-ui/react";
import { ValueDataGridColumn } from "../../types/value.data-grid.column";


export function IsCancelled({ value }: ValueDataGridColumn<boolean | undefined>) {
    const color = value ?
        'red' :
        'green'

    return (
        <Badge
            title={value ? 'Swab Inativo' : 'Swab Ativo'}
            _hover={{ cursor: 'text' }}
            colorPalette={color}
        >
            {value ? 'Sim' : 'NÃO'}
        </Badge>
    )
}