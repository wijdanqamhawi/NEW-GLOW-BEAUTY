import useCart from "../hooks/useCart";
import { useAuthStore } from "../store/useAuthStore";
import CartUI from "../components/CartUI";

export default function Cart() {
  const token = useAuthStore((state) => state.token);

  const { data, isPending, isError, error } = useCart();

  return (
    <CartUI
      token={token}
      data={data}
      isPending={isPending}
      isError={isError}
      error={error}
    />
  );
}