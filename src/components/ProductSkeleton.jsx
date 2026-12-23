import { Grid, Card, Skeleton, Box } from "@mui/material";

export default function ProductSkeleton({ count = 8 }) {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid
          key={index}
          size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
        >
          <Card>
            <Skeleton
              variant="rectangular"
              animation="wave"
              sx={{ height: { xs: 180, sm: 200, md: 220 } }}
            />

            <Box sx={{ p: 2 }}>
              <Skeleton animation="wave" width="80%" height={30} />
              <Skeleton animation="wave" width="50%" height={25} />
              <Skeleton animation="wave" width="35%" height={30} />
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}