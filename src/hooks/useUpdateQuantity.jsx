import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { updateQuantity } from "../api/cartApi";

export default function useUpdateQuantity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, count }) =>
      updateQuantity(productId, count),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });
}