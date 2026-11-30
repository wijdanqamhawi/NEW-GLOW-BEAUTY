import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { clearCart } from "../api/cartApi";

export default function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clearCart,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });
}