import type { Dispatch, SetStateAction } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";

type Props = {
  checkInTime: string;
  setCheckInTime: Dispatch<SetStateAction<string>>;
  checkOutTime: string;
  setCheckOutTime: Dispatch<SetStateAction<string>>;
  onBack: () => void;
  onNext: () => void;
};

export default function CheckInOutStep({
  checkInTime,
  setCheckInTime,
  checkOutTime,
  setCheckOutTime,
  onBack,
  onNext,
}: Props) {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Check-in and checkout times
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Set the times guests can arrive and when they need to leave.
        </Typography>
      </Box>

      <TextField
        label="Check-in starts"
        type="time"
        value={checkInTime}
        onChange={(event) => setCheckInTime(event.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
        fullWidth
      />
      <TextField
        label="Check out by"
        type="time"
        value={checkOutTime}
        onChange={(event) => setCheckOutTime(event.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
        fullWidth
      />

      <Stack direction="row" sx={{ justifyContent: "space-between" }}>
        <Button onClick={onBack}>Back</Button>
        <Button variant="contained" onClick={onNext}>
          Continue
        </Button>
      </Stack>
    </Stack>
  );
}
