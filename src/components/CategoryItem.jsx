import Chip from "@mui/material/Chip";

export default function CategoryItem({ category }) {
  return (
    <Chip
      label={category.name}
      color="primary"
      variant="outlined"
      clickable
    />
  );
}