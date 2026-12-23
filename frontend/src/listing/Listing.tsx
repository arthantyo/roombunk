import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { Avatar, Box, Button, Divider, Typography } from "@mui/material";
import { getListingById } from "../api/listings";
import { getReviewsByListingId } from "../api/reviews";
import { useBooking } from "./useBooking";
import ListingGallery from "./components/ListingGallery";
import BookingSidebar from "./components/BookingSidebar";
import { BookmarkBorder, Star } from "@mui/icons-material";
import ReviewSummary from "./components/reviews/ReviewSummary";
import PageNotFound from "../layout/PageNotFound";
import WishlistModal from "./components/WishlistModal";
import { useAuth } from "../auth/useAuth";
import { useMemo, useState } from "react";
import { AmenitySection } from "./components/amenities/AmenitySection";
import ListingSkeleton from "./components/ListingSkeleton";
import { formatTime } from "../utils/timeFormatter";

export default function Listing() {
  const { id } = useParams();
  const { isAuthenticated, openAuthModal, user } = useAuth();
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const booking = useBooking();

  const { data: listing, isLoading: hotelLoading } = useQuery({
    queryKey: ["listing", id],
    queryFn: () => getListingById(id!),
    enabled: !!id,
  });
  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => getReviewsByListingId(id!),
    enabled: !!id,
  });

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return (
      reviews.reduce((total, review) => total + review.overallRating, 0) /
      reviews.length
    ).toFixed(2);
  }, [reviews]);

  if (hotelLoading) {
    return <ListingSkeleton />;
  }

  if (!listing) {
    return <PageNotFound />;
  }

  return (
    <Box sx={{ maxWidth: 1280, mx: "auto", px: { xs: 1.5, md: 3 }, py: 2.5 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          gap: 6,
          my: 2.5,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 500,
            letterSpacing: -2,
            lineHeight: 1,
            fontSize: { xs: "2rem", md: "2.4rem" },
          }}
        >
          {listing.title}
        </Typography>

        <Button
          variant="outlined"
          startIcon={<BookmarkBorder fontSize="small" />}
          onClick={() => {
            if (!isAuthenticated) {
              openAuthModal();
              return;
            }
            setWishlistOpen(true);
          }}
          sx={{
            alignSelf: "center",
            borderRadius: 2,
            color: "#222222",
            borderColor: "rgba(18,18,18,0.2)",
            backgroundColor: "transparent",
            px: { xs: 1, sm: 1.5 },
            minWidth: { xs: 40, sm: "auto" },
            textTransform: "none",
            fontWeight: 500,
            flexShrink: 0,

            "& .MuiButton-startIcon": {
              margin: { xs: 0, sm: "0 8px 0 -4px" },
            },
          }}
        >
          <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
            Save
          </Box>
        </Button>
      </Box>

      <WishlistModal
        listingId={listing.id}
        listingName={listing.title}
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
      />

      <ListingGallery title={listing.title} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr",
            lg: "minmax(0, 1.8fr) minmax(260px, 1fr)",
          },
          gap: { xs: 3, sm: 6, lg: 12 },
          alignItems: "flex-start",
        }}
      >
        <Box
          sx={{
            flex: 1,
            order: { xs: 2, sm: 2, md: 2, lg: 1 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: 2,
              mb: 3,
            }}
          >
            <Box sx={{ flex: "1 1 0", minWidth: 0, mt: 1.2 }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 500,
                  letterSpacing: -1,
                  color: "#1e1e1e",
                  mb: 1,
                  fontSize: { xs: "1.6rem", md: "1.8rem" },
                }}
              >
                {listing.title} in {listing.city}, {listing.country}
              </Typography>

              {/* rating */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: "black",
                  marginBottom: 1.5,
                }}
              >
                {reviews.length > 0 && (
                  <>
                    <Typography sx={{ fontWeight: 500, fontSize: "1.05rem" }}>
                      <Star sx={{ color: "black", fontSize: 10, mr: 0.5 }} />
                      {averageRating} •
                    </Typography>

                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: "1.05rem",
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      {reviews.length} reviews
                    </Typography>
                  </>
                )}
              </Box>

              <Typography
                sx={{
                  maxWidth: 760,
                  color: "#4c4c4c",
                  fontSize: "1.05rem",
                  lineHeight: 1.6,
                }}
              >
                {listing.description ||
                  `Stay in ${listing.city}, ${listing.country}.`}
              </Typography>
            </Box>
          </Box>

          {listing.host?.username && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 3,
              }}
            >
              <Avatar sx={{ width: 48, height: 48, bgcolor: "#0f6f5c" }}>
                {listing.host.username.charAt(0).toUpperCase()}
              </Avatar>
              <Typography sx={{ fontWeight: 500, fontSize: "1rem" }}>
                Hosted by {listing.host.username}
              </Typography>
            </Box>
          )}

          <Divider sx={{ mb: 3 }} />

          <AmenitySection amenities={listing.amenities ?? []} />

          <Divider sx={{ my: 3 }} />

          <Box component="section" aria-labelledby="house-rules-title">
            <Typography
              id="house-rules-title"
              variant="h5"
              sx={{ fontWeight: 600, mb: 2 }}
            >
              House rules
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr 1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Check-in
                </Typography>
                <Typography sx={{ fontWeight: 500 }}>
                  From {formatTime(listing.checkInTime)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Checkout
                </Typography>
                <Typography sx={{ fontWeight: 500 }}>
                  By {formatTime(listing.checkOutTime)}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            width: { xs: "100%", sm: "100%", md: "100%", lg: 380 },
            order: { xs: 1, sm: 1, md: 1, lg: 2 },
          }}
        >
          <BookingSidebar
            listing={listing}
            {...booking}
            isOwner={user?.userId === listing.host?.id}
          />
        </Box>
      </Box>
      <Divider sx={{ my: 4 }} />
      <ReviewSummary listingId={listing.id} />
    </Box>
  );
}
