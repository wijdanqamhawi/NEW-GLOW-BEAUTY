import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

import { removeItem } from "../api/cartApi";

export default function useRemoveItem() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (productId) => removeItem(productId),

    onSuccess: () => {
      toast.success(t("cart.removed"));

      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },

    onError: () => {
      toast.error(t("common.error"));
    },
  });
}