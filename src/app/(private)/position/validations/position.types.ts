import type { ApiResponse, Meta } from "@/app/shared/types/api.response";

export interface Position {
    id: string;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface PositionsResponse extends Omit<ApiResponse<Position[]>, "meta"> {
    meta: Meta | null;
}
