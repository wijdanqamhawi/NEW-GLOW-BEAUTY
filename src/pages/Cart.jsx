import useCart from "../hooks/useCart";
import CartUI from "../components/CartUI";

export default function Cart() {
  const { data, isPending, isError } = useCart();

  return (
    <CartUI
      data={data}
      isPending={isPending}
      isError={isError}
    />
  );
}