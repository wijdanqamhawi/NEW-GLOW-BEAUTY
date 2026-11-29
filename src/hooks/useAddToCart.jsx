import { useMutation } from "@tanstack/react-query";
import { addToCart } from "../api/cartApi";

export default function useAddToCart() {
  return useMutation({
    mutationFn: (productId) => addToCart(productId),
  });
}