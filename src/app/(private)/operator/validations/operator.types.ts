import type { ApiResponse, Meta } from "@/app/shared/types/api.response";
import type { Position } from "../../position/validations/position.types";
import { Sector } from "../../sector/validations/sector.types";

export interface OperatorsResponse extends Omit<ApiResponse<Operator[]>, "meta"> {
    meta: Meta | null;
}

export interface Operator {
    id: string;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    position: Pick<Position, "id" | "name" | "createdAt" | "updatedAt">;
    sector: Pick<Sector, "id" | "name" | "createdAt" | "updatedAt">;
}
