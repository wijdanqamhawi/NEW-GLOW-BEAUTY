import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import useCart from "../hooks/useCart";
import useCheckout from "../hooks/useCheckout";
import CheckoutUI from "../components/CheckoutUI";

export default function Checkout() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const checkoutLock = useRef(false);

  const {
    data: cart,
    isPending: isCartPending,
    isError: isCartError,
  } = useCart();

  const {
    mutate: checkoutRequest,
    isPending,
    isError,
  } = useCheckout();

  const handleCheckout = () => {
    if (
      checkoutLock.current ||
      isPending ||
      !cart?.items?.length
    ) return;

    checkoutLock.current = true;

    checkoutRequest(paymentMethod, {
      onSuccess: (response) => {
        if (!response?.success) {
          checkoutLock.current = false;
          toast.error(t("common.error"));
          return;
        }

        if (paymentMethod === "Cash") {
          toast.success(t("checkout.orderSuccess"));
          navigate("/home", { replace: true });
        }

        if (paymentMethod === "Visa") {
          if (response?.url) {
            window.location.href = response.url;
          } else {
            checkoutLock.current = false;
            toast.error(t("common.error"));
          }
        }
      },

      onError: () => {
        checkoutLock.current = false;
        toast.error(t("common.error"));
      },
    });
  };

  return (
    <CheckoutUI
      cart={cart}
      paymentMethod={paymentMethod}
      setPaymentMethod={setPaymentMethod}
      handleCheckout={handleCheckout}
      isPending={isPending}
      isError={isError}
      isCartPending={isCartPending}
      isCartError={isCartError}
    />
  );
}