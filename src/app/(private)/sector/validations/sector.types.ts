import type { ApiResponse, Meta } from "@/app/shared/types/api.response";

export interface Sector {
    id: string;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface SectorsResponse extends Omit<ApiResponse<Sector[]>, "meta"> {
    meta: Meta | null;
}
