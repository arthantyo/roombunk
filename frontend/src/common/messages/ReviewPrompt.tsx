import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Rating,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { createReview, getReviewsByListingId } from "../../api/reviews";
import { useAuth } from "../../auth/useAuth";
import { StarBorderRounded } from "@mui/icons-material";

type RatingKey =
  | "overallRating"
  | "cleanliness"
  | "accuracy"
  | "checkIn"
  | "communication"
  | "location"
  | "valueForMoney";

const ratingFields: { key: RatingKey; label: string }[] = [
  { key: "overallRating", label: "Overall rating" },
  { key: "cleanliness", label: "Cleanliness" },
  { key: "accuracy", label: "Accuracy" },
  { key: "checkIn", label: "Check-in" },
  { key: "communication", label: "Communication" },
  { key: "location", label: "Location" },
  { key: "valueForMoney", label: "Value for money" },
];

const initialRatings: Record<RatingKey, number> = {
  overallRating: 0,
  cleanliness: 0,
  accuracy: 0,
  checkIn: 0,
  communication: 0,
  location: 0,
  valueForMoney: 0,
};

type Props = {
  listingId: number;
  listingTitle: string;
};

export function ReviewPrompt({ listingId, listingTitle }: Props) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");
  const [ratings, setRatings] = useState(initialRatings);

  const reviewsQuery = useQuery({
    queryKey: ["reviews", listingId],
    queryFn: () => getReviewsByListingId(listingId),
  });

  const alreadyReviewed = reviewsQuery.data?.some(
    (review) => review.user?.id === user?.userId,
  );

  const reviewMutation = useMutation({
    mutationFn: () =>
      createReview({
        listingId,
        content: content.trim(),
        ...ratings,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews", listingId] });
      setOpen(false);
    },
  });

  const isComplete =
    content.trim().length > 0 &&
    Object.values(ratings).every((rating) => rating > 0);

  if (reviewsQuery.isLoading) return null;

  if (alreadyReviewed) {
    return (
      <Paper
        variant="outlined"
        sx={{
          py: 1.5,
          px: 2,
          bgcolor: "#fff",
          borderRadius: 0,
          borderBottom: 0,
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: "center" }}
        >
          You have reviewed this listing. Thank you!
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      <Paper
        variant="outlined"
        sx={{ py: 1, px: 2, bgcolor: "#fff", borderRadius: 0 }}
      >
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="text"
            startIcon={<StarBorderRounded />}
            sx={{ textTransform: "none" }}
            onClick={() => setOpen(true)}
          >
            Write a review
          </Button>
        </Box>
      </Paper>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Review {listingTitle}</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ pt: 1 }}>
            {ratingFields.map(({ key, label }) => (
              <Stack
                key={key}
                direction="row"
                spacing={2}
                sx={{ justifyContent: "space-between", alignItems: "center" }}
              >
                <Typography>{label}</Typography>
                <Rating
                  name={key}
                  value={ratings[key] || null}
                  onChange={(_event, value) =>
                    setRatings((current) => ({
                      ...current,
                      [key]: value ?? 0,
                    }))
                  }
                />
              </Stack>
            ))}
            <TextField
              label="Your review"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              multiline
              minRows={4}
              required
              fullWidth
            />
            {reviewMutation.isError && (
              <Alert severity="error">Unable to submit your review.</Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!isComplete || reviewMutation.isPending}
            onClick={() => reviewMutation.mutate()}
          >
            Submit review
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
