import Chip from "@mui/material/Chip";
import { useNavigate } from "react-router-dom";

export default function CategoryItem({ category }) {
  const navigate = useNavigate();

  const handleCategoryClick = () => {
    navigate(`/products?categoryId=${category.id}`);
  };

  return (
    <Chip
      label={category.name}
      color="primary"
      variant="outlined"
      clickable
      onClick={handleCategoryClick}
    />
  );
}