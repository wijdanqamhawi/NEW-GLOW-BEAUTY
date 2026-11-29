import { useParams } from "react-router-dom";
import useProduct from "../hooks/useProduct";
import ProductDetailsUI from "../components/ProductDetailsUI";

export default function ProductDetails() {
  const { id } = useParams();

  const { data, isPending, isError, error } = useProduct(id);

  const product = data?.data ?? data;

  return (
    <ProductDetailsUI
      product={product}
      isPending={isPending}
      isError={isError}
      error={error}
    />
  );
}