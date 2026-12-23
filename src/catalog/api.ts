import { apiRequest } from "../api/client";
import type {
  CompanionAvailability,
  CompanionDetail,
  CompanionSummary,
  HotelDetail,
  HotelRoomType,
  HotelSummary,
  Pagination,
} from "./types";

function queryString(values: Record<string, string | number | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) if (value !== undefined && value !== "") params.set(key, String(value));
  const result = params.toString();
  return result ? `?${result}` : "";
}

export function listHotels(filters: { city?: string; countryCode?: string; page?: number } = {}) {
  return apiRequest<{ data: HotelSummary[]; pagination: Pagination }>(`/v1/hotels${queryString({ limit: 20, ...filters })}`);
}

export function getHotel(hotelId: string) {
  return apiRequest<HotelDetail>(`/v1/hotels/${hotelId}`);
}

export function listHotelRoomTypes(hotelId: string) {
  return apiRequest<{ data: HotelRoomType[] }>(`/v1/hotels/${hotelId}/room-types`);
}

export function listCompanions(filters: { language?: string; serviceArea?: string; limit?: number; page?: number } = {}) {
  return apiRequest<{ data: CompanionSummary[]; pagination: Pagination }>(`/v1/companions${queryString({ limit: 20, ...filters })}`);
}

export function getCompanion(companionId: string) {
  return apiRequest<CompanionDetail>(`/v1/companions/${encodeURIComponent(companionId)}`);
}

export function getCompanionAvailability(companionId: string, serviceId: string, date: string) {
  return apiRequest<CompanionAvailability>(
    `/v1/companions/${encodeURIComponent(companionId)}/availability${queryString({ serviceId, date })}`,
  );
}

export async function listAllCompanions(filters: Parameters<typeof listCompanions>[0] = {}) {
  const first = await listCompanions(filters);
  const pageCount = Math.ceil(first.pagination.total / Math.max(1, first.pagination.limit));
  const remaining = await Promise.all(Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) =>
    listCompanions({ ...filters, page: index + 2 })));
  return { ...first, data: [...first.data, ...remaining.flatMap(page => page.data)] };
}
