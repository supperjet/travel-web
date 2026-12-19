import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type BookingDraftItem = HotelDraftItem | CompanionDraftItem;

export interface HotelDraftItem {
  key: string;
  type: "HOTEL";
  hotelName: string;
  roomTypeName: string;
  ratePlanName: string;
  ratePlanId: string;
  checkIn: string;
  checkOut: string;
  roomCount: number;
  guestCount: number;
  unitAmount: string;
  currency: string;
  priceUnit: "PER_ROOM_NIGHT" | "PER_STAY";
}

export interface CompanionDraftItem {
  key: string;
  type: "COMPANION";
  companionId?: string; // Older saved drafts only have a service ID.
  companionName: string;
  serviceName: string;
  serviceId: string;
  date: string;
  availabilityIds: string[];
  startsAt: string;
  endsAt: string;
  timezone: string;
  estimatedAmount: string;
  currency: string;
}

interface BookingDraftContextValue {
  items: BookingDraftItem[];
  addItem(item: BookingDraftItem, hostServices?: string[]): "added" | "duplicate" | "conflict";
  removeItem(key: string): void;
  finishCheckout(keys: string[]): void;
  clear(): void;
}

const storageKey = "localloop.booking-draft.v2";
const BookingDraftContext = createContext<BookingDraftContextValue | null>(null);

function readInitialItems(): BookingDraftItem[] {
  try {
    const value = localStorage.getItem(storageKey);
    return value ? JSON.parse(value) as BookingDraftItem[] : [];
  } catch {
    return [];
  }
}

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BookingDraftItem[]>(readInitialItems);
  // Keep consecutive cart actions in sync even before React renders the next state.
  const current = useRef(items);

  const value = useMemo<BookingDraftContextValue>(() => {
    function save(next: BookingDraftItem[]) {
      current.current = next;
      setItems(next);
      try {
        if (next.length) localStorage.setItem(storageKey, JSON.stringify(next));
        else localStorage.removeItem(storageKey);
      } catch { /* Keep the in-memory cart available. */ }
    }

    return {
      items,
      addItem(item, hostServices = []) {
        if (item.type === "HOTEL") {
          save([...current.current.filter(existing => existing.key !== item.key), item]);
          return "added";
        }
        const start = Date.parse(item.startsAt);
        const end = Date.parse(item.endsAt);
        for (const existing of current.current) {
          if (existing.type !== "COMPANION") continue;
          const sameHost = existing.companionId && item.companionId
            ? existing.companionId === item.companionId
            : existing.serviceId === item.serviceId || hostServices.includes(existing.serviceId);
          if (!sameHost) continue;

          const from = Date.parse(existing.startsAt);
          const to = Date.parse(existing.endsAt);
          if (start === from && end === to) return "duplicate";
          if (start < to && end > from) return "conflict";
        }
        save([...current.current, item]);
        return "added";
      },
      removeItem: key => save(current.current.filter(item => item.key !== key)),
      finishCheckout: keys => save(current.current.filter(item => !keys.includes(item.key))),
      clear: () => save([]),
    };
  }, [items]);

  return <BookingDraftContext.Provider value={value}>{children}</BookingDraftContext.Provider>;
}

export function useBookingDraft() {
  const value = useContext(BookingDraftContext);
  if (!value) throw new Error("useBookingDraft must be used inside BookingDraftProvider");
  return value;
}
