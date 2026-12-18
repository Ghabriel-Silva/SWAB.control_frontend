import { SwabCheckType } from "@/app/(private)/types/swab"
import { Badge, } from "@chakra-ui/react"
import { ValueDataGridColumn } from "../../types/value.data-grid.column"
import { defineColorTypeSwab } from "@/app/(private)/utils/defineColorTypeSwab"

export function TypeSwab({ value }: ValueDataGridColumn<SwabCheckType>) {

    return (
        <Badge
            title={value.toUpperCase()}
            _hover={{cursor: 'text'}}
            colorPalette={defineColorTypeSwab(value)} >
            {value.toUpperCase()}
        </Badge>
    )
}

