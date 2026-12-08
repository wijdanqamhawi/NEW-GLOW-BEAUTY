import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { checkout } from "../api/checkoutApi";

export default function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkout,

    onSuccess: (data, paymentMethod) => {
      if (data?.success && paymentMethod === "Cash") {
        return queryClient.invalidateQueries({
          queryKey: ["cart"],
        });
      }
    },
  });
}