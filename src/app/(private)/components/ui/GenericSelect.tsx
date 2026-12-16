"use client";

import {
    Box,
    createListCollection,
    Portal,
    Select
} from "@chakra-ui/react";
import { Controller, useFormContext } from "react-hook-form";
import { useId } from "react";
import { FormField } from "./FormField";
import { SubtitleText } from "@/app/(private)/components";
import { capitalizeWords } from "@/app/shared/utils/capitalizeWords";

interface GenericSelectProps {
    name: string;
    label: string;
    options: { label: string; value: string }[];
    disabled?: boolean;
    placeholder?: string;
    error?: string;
}

export function GenericSelect({
    name,
    label,
    options,
    disabled,
    placeholder = "Todos",
    error,
}: GenericSelectProps) {
    const { control, formState, getFieldState } = useFormContext()
    const id = useId()
    const labelId = `${id}-label`
    const triggerId = `${id}-trigger`

    const collection = createListCollection({
        items: options.map((option) => ({
            ...option,
            label: capitalizeWords(option.label),
        })),
    });

    return (
        <Box
            maxW="350px"
            minW={0}
        >
            <FormField
                error={error ?? getFieldState(name, formState).error?.message}
            >
                <Controller
                    control={control}
                    name={name}
                    render={({ field }) => (
                        <Select.Root
                            ids={{ label: labelId, trigger: triggerId }}
                            name={field.name}
                            collection={collection}
                            value={typeof field.value === "string" && field.value ? [field.value] : []}
                            onValueChange={({ value }) => field.onChange(value[0] === "all" ? "" : value[0] ?? "")}
                            onFocusOutside={field.onBlur}
                            disabled={disabled}
                            size="xs"
                        >
                            <Select.Label htmlFor={triggerId} _disabled={{ opacity: 1 }}>
                                <SubtitleText>{label}</SubtitleText>
                            </Select.Label>
                            <Select.HiddenSelect />
                            <Select.Control>
                                <Select.Trigger ref={field.ref}>
                                    <Select.ValueText placeholder={placeholder} />
                                </Select.Trigger>
                                <Select.IndicatorGroup>
                                    <Select.ClearTrigger />
                                    <Select.Indicator color="colorPalette.fg" />
                                </Select.IndicatorGroup>
                            </Select.Control>
                            <Portal>
                                <Select.Positioner>
                                    <Select.Content>
                                        {collection.items.map((item) => (
                                            <Select.Item
                                                key={item.value}
                                                item={item}
                                            >
                                                {item.label}
                                                <Select.ItemIndicator />
                                            </Select.Item>
                                        ))}
                                    </Select.Content>
                                </Select.Positioner>
                            </Portal>
                        </Select.Root>
                    )}
                />
            </FormField>
        </Box>
    );
}
