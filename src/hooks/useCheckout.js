import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { checkout } from "../api/checkoutApi";

export default function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkout,

    onSuccess: async (data, paymentMethod) => {
      if (data?.success && paymentMethod === "Cash") {
        await queryClient.invalidateQueries({
          queryKey: ["cart"],
        });

        await queryClient.invalidateQueries({
          queryKey: ["profile"],
        });
      }
    },
  });
}