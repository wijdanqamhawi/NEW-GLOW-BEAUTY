import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

import { clearCart } from "../api/cartApi";

export default function useClearCart() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: clearCart,

    onSuccess: () => {
      toast.success(t("cart.cleared"));

      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },

    onError: () => {
      toast.error(t("common.error"));
    },
  });
}