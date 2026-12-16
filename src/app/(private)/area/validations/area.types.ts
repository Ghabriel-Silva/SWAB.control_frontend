import type { ApiResponse, Meta } from "@/app/shared/types/api.response";

export interface Area {
    id: string;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AreasResponse extends Omit<ApiResponse<Area[]>, "meta"> {
    meta: Meta | null;
}
