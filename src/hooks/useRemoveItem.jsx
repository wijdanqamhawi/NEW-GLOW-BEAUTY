import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { removeItem } from "../api/cartApi";

export default function useRemoveItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId) => removeItem(productId),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });
}