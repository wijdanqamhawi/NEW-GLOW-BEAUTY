import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addReview } from "../api/reviewApi";

export default function useAddReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, rating, comment }) =>
      addReview(productId, { rating, comment }),

    onSuccess: (data, variables) => {
      if (data?.success === false) return;

      return queryClient.invalidateQueries({
        queryKey: ["product", variables.productId],
      });
    },
  });
}