import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

import { updateQuantity } from "../api/cartApi";

export default function useUpdateQuantity() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: ({ productId, count }) =>
      updateQuantity(productId, count),

    onSuccess: () => {
      toast.success(t("cart.quantityUpdated"));

      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },

    onError: () => {
      toast.error(t("common.error"));
    },
  });
}