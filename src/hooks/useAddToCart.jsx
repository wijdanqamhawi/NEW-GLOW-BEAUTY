import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { addToCart } from "../api/cartApi";

export default function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId) => addToCart(productId),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });
}