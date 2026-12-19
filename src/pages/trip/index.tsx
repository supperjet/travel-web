import "../../styles/booking.less";
import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";
import { X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { useNavigate } from "react-router-dom";
import { ApiError } from "../../api/client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, loginPath, verifyEmailPath } from "../../routing/navigation";

import { useAuth } from "../../auth/AuthProvider";
import { formatMoney, formatHour } from "../../catalog/format";
import { FormError } from "../../components/FormError";
import { createOrder } from "../../orders/api";
import {
  checkoutIdempotencyKey,
  clearCheckoutAttempt,
} from "../../orders/idempotency";
import type { CreateOrderInput } from "../../orders/types";
import {
  useBookingDraft,
  type HotelDraftItem,
} from "../../booking/BookingDraftProvider";

function hotelEstimate(item: HotelDraftItem): string {
  if (item.priceUnit === "PER_STAY") return item.unitAmount;
  const nights = Math.max(
    1,
    Math.round(
      (Date.parse(item.checkOut) - Date.parse(item.checkIn)) / 86_400_000,
    ),
  );
  return (
    BigInt(item.unitAmount) *
    BigInt(nights) *
    BigInt(item.roomCount)
  ).toString();
}

export function TripDraftPage() {
  const { t, language } = useLanguage();
  const { items, removeItem, clear, finishCheckout } = useBookingDraft();
  const { identity, refreshIdentity } = useAuth();
  const navigate = useNavigate();
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [slot, setSlot] = useState(() => {
    try {
      return sessionStorage.getItem("lu.package-slot") ?? "";
    } catch {
      return "";
    }
  });
  const selectSlot = (key: string) => {
    setSlot(key);
    try {
      sessionStorage.setItem("lu.package-slot", key);
    } catch {
      /* Keep selection in memory. */
    }
  };
  const picked = items.find((item) => item.key === slot);
  const amount = picked
    ? formatMoney(
        picked.type === "HOTEL"
          ? hotelEstimate(picked)
          : picked.estimatedAmount,
        picked.currency,
        language,
      )
    : formatMoney("0", "USD", language);
  const orderInput: CreateOrderInput = {
    items: (picked ? [picked] : []).map((item) =>
      item.type === "HOTEL"
        ? {
            type: item.type,
            ratePlanId: item.ratePlanId,
            checkIn: item.checkIn,
            checkOut: item.checkOut,
            roomCount: item.roomCount,
            guestCount: item.guestCount,
          }
        : {
            type: item.type,
            serviceId: item.serviceId,
            availabilityIds: item.availabilityIds,
          },
    ),
  };
  const createOrderMutation = useMutation({
    mutationFn: () =>
      createOrder(orderInput, checkoutIdempotencyKey(orderInput.items)),
    onError: (error) => {
      if (
        error instanceof ApiError &&
        error.code === "EMAIL_VERIFICATION_REQUIRED"
      ) {
        setVerifyOpen(true);
        void refreshIdentity().catch(() => {});
      }
    },
    onSuccess: ({ order }) => {
      clearCheckoutAttempt();
      finishCheckout([slot]);
      selectSlot("");
      navigate(`/orders/${encodeURIComponent(order.id)}`);
    },
  });

  return (
    <div className="trip-page">
      <Dialog.Root open={verifyOpen} onOpenChange={setVerifyOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="checkout-verify-overlay" />
          <Dialog.Content className="checkout-verify-dialog">
            <Dialog.Close className="checkout-verify-close" aria-label={t("otp.closeDialog")}>
              <X size={19} strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
            <Dialog.Title>{t("otp.checkout")}</Dialog.Title>
            <Dialog.Description>
              {t("otp.dialogDescription")}
            </Dialog.Description>
            <div className="checkout-verify-actions">
              <Dialog.Close className="button button-ghost">
                {t("otp.keepBrowsing")}
              </Dialog.Close>
              <Link
                className="button button-accent"
                to={verifyEmailPath("/trip")}
              >
                {t("otp.verify")}
              </Link>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <header className="trip-head">
        <div>
          <h1>
            {t("cart.your")} <em>{t("cart.cartEmphasis")}</em>
          </h1>
          <p>
            {t("cart.services")} · {items.length}
          </p>
        </div>
        {items.length > 0 && (
          <button
            className="button button-ghost button-small"
            type="button"
            disabled={createOrderMutation.isPending}
            onClick={() => {
              clear();
              selectSlot("");
            }}
          >
            {t("cart.clearCart")}
          </button>
        )}
      </header>
      <h2 className="package-heading">{t("cart.choosePackage")}</h2>
      <div className="trip-layout package-layout">
        <aside className="package-panel">
          <p className="eyebrow">{t("cart.stepPackage")}</p>
          <div className="package-types">
            <div>
              <strong>
                {t(picked?.type === "HOTEL" ? "cart.legacy" : "cart.hostOnly")}
              </strong>
              <small>{t("cart.hostOnlyDetail")}</small>
            </div>
            <div aria-disabled="true">
              <strong>{t("cart.hostHotel")}</strong>
              <small>{t("hotels.comingSoon")}</small>
            </div>
          </div>
          <p className="eyebrow">{t("cart.fillSlots")}</p>
          <div className="package-slot">
            <p>{t(picked?.type === "HOTEL" ? "nav.hotel" : "cart.hostSlot")}</p>
            {picked ? (
              <>
                <strong>
                  {picked.type === "HOTEL"
                    ? picked.hotelName
                    : picked.companionName}
                </strong>
                <span>
                  {picked.type === "HOTEL" ? picked.checkIn : picked.date} ·{" "}
                  {amount}
                </span>
                <button
                  type="button"
                  disabled={createOrderMutation.isPending}
                  onClick={() => selectSlot("")}
                >
                  {t("cart.unfill")}
                </button>
              </>
            ) : (
              <span className="package-empty-slot">{t("cart.emptySlot")}</span>
            )}
          </div>
          <div className="package-slot concierge-slot">
            <p>{t("nav.concierge")}</p>
            <strong>{t("cart.conciergeName")}</strong>
            <span>{t("cart.freePrice")}</span>
          </div>
          <div className="package-checkout">
            {!(
              createOrderMutation.error instanceof ApiError &&
              createOrderMutation.error.code === "EMAIL_VERIFICATION_REQUIRED"
            ) && <FormError error={createOrderMutation.error} />}
            {!picked || identity ? (
              <button
                className="button button-accent button-block"
                type="button"
                disabled={!picked || createOrderMutation.isPending}
                onClick={() =>
                  identity?.user.emailVerified
                    ? createOrderMutation.mutate()
                    : setVerifyOpen(true)
                }
              >
                {t(
                  createOrderMutation.isPending
                    ? "cart.creating"
                    : identity
                      ? "cart.createOrder"
                      : "cart.signInToContinue",
                )}{" "}
                · {amount}
              </button>
            ) : (
              <Link
                className="button button-accent button-block"
                to={loginPath("/trip")}
              >
                {t("cart.signInToContinue")} · {amount}
              </Link>
            )}
            <small>{t("cart.paymentNotice")}</small>
          </div>
        </aside>
        {!items.length ? (
          <div className="empty-trip">
            <p className="eyebrow">{t("cart.nothingToFill")}</p>
            <h2 className="title">{t("cart.addFirst")}</h2>
            <p className="desc">
              {t("cart.startByAddingALocalHostExperience")}
            </p>
            <Link className="button button-accent" to="/companions#hosts">
              {t("companions.meetTheHosts")}
            </Link>
          </div>
        ) : (
          <div className="trip-items">
            {items.map((item, index) => (
              <article className="trip-item" key={item.key}>
                <span className="trip-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.type === "HOTEL" ? (
                  <div className="trip-item-copy">
                    <p className="card-label">{t("nav.hotel")}</p>
                    <h2>{item.hotelName}</h2>
                    <strong>
                      {item.roomTypeName} · {item.ratePlanName}
                    </strong>
                    <span>
                      {item.checkIn} → {item.checkOut} ·{" "}
                      {t("cart.roomAndGuestCount", {
                        rooms: item.roomCount,
                        guests: item.guestCount,
                      })}
                    </span>
                  </div>
                ) : (
                  <div className="trip-item-copy">
                    <p className="card-label">{t("nav.host")}</p>
                    <h2>{item.companionName}</h2>
                    <strong>{item.serviceName}</strong>
                    <span>
                      {item.date} ·{" "}
                      {formatHour(item.startsAt, item.timezone, language)} –{" "}
                      {formatHour(item.endsAt, item.timezone, language)} ·{" "}
                      {t("common.hourCount", {
                        count: item.availabilityIds.length,
                      })}
                    </span>
                  </div>
                )}
                <div className="trip-price">
                  <span>{t("cart.estimatedPrice")}</span>
                  <strong>
                    {formatMoney(
                      item.type === "HOTEL"
                        ? hotelEstimate(item)
                        : item.estimatedAmount,
                      item.currency,
                      language,
                    )}
                  </strong>
                  <button
                    className="fill-slot"
                    disabled={
                      createOrderMutation.isPending || slot === item.key
                    }
                    onClick={() => selectSlot(item.key)}
                  >
                    {t(slot === item.key ? "companion.selected" : "cart.fill")}
                  </button>
                  <button
                    type="button"
                    disabled={createOrderMutation.isPending}
                    onClick={() => removeItem(item.key)}
                  >
                    {t("cart.remove")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
