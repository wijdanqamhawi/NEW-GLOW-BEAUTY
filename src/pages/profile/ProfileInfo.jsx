import {
  Paper,
  Typography,
  Box,
  TextField,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import useProfile from "../../hooks/useProfile";

export default function ProfileInfo() {
  const { t } = useTranslation();

  const { data, isPending, isError } = useProfile();

  const profile = data;

  if (isPending) {
    return (
      <Box sx={{ textAlign: "center", py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !profile || data?.success === false) {
    return (
      <Alert severity="error">
        {t("common.error")}
      </Alert>
    );
  }

  return (
    <Paper
      elevation={2}
      sx={{
        p: 4,
        border: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
      }}
    >
      <Typography
        variant="h5"
        color="primary.main"
        sx={{ mb: 3, fontWeight: 700 }}
      >
        {t("profile.personalInfo")}
      </Typography>

      <Divider sx={{ mb: 4 }} />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
          },
          gap: 3,
        }}
      >
        <TextField
          label={t("profile.fullName")}
          value={profile.fullName ?? ""}
          slotProps={{
            input: { readOnly: true },
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          label={t("profile.email")}
          value={profile.email ?? ""}
          slotProps={{
            input: { readOnly: true },
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          label={t("profile.phoneNumber")}
          value={profile.phoneNumber ?? ""}
          slotProps={{
            input: { readOnly: true },
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          label={t("profile.city")}
          value={profile.city ?? ""}
          slotProps={{
            input: { readOnly: true },
            inputLabel: { shrink: true },
          }}
        />
      </Box>
    </Paper>
  );
}