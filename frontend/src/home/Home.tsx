import { ListingCardSkeleton } from "./components/ListingCardSkeleton";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { Grow, Zoom } from "@mui/material";
import { Box, Pagination, Stack, Typography } from "@mui/material";
import { getListings } from "../api/listings";
import { useMemo } from "react";
import { ListingCard } from "./components/ListingCard";

function SectionHeader({ title }: { title: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2.5,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 500,
          fontSize: { xs: "1.2rem", md: "1.4rem" },
          letterSpacing: -0.8,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedPage = Number(searchParams.get("page") ?? "1");
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? requestedPage - 1
      : 0;
  const listingSearchParams = useMemo(
    () => ({
      destination: searchParams.get("destination") || undefined,
      checkIn: searchParams.get("checkIn") || undefined,
      checkOut: searchParams.get("checkOut") || undefined,
      guests: searchParams.has("guests")
        ? Number(searchParams.get("guests"))
        : undefined,
      rooms: searchParams.has("rooms")
        ? Number(searchParams.get("rooms"))
        : undefined,
      pets: searchParams.has("pets")
        ? searchParams.get("pets") === "true"
        : undefined,
    }),
    [searchParams],
  );

  const { data, isLoading } = useQuery({
    queryKey: ["listings", listingSearchParams, page],
    queryFn: () => getListings({ ...listingSearchParams, page }),
  });

  const listings = data?.content ?? [];

  return (
    <Box
      sx={{
        pt: 2,
        pb: { xs: 10, md: 2 },
      }}
    >
      <Box sx={{ mb: 4, px: { xs: 1, md: 3 } }}>
        <SectionHeader title="Our stays" />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
              md: "repeat(6, minmax(0, 1fr))",
            },
            gap: { xs: 1.5, sm: 2, md: 2.2 },
            pb: 1,
          }}
        >
          {isLoading &&
            Array.from({ length: 12 }).map((_, index) => (
              <ListingCardSkeleton key={index} />
            ))}

          {!isLoading &&
            listings.map((listing, index) => (
              <Grow in={!isLoading} timeout={300 + index * 70} key={listing.id}>
                <Box>
                  <ListingCard listing={listing} />
                </Box>
              </Grow>
            ))}
        </Box>
      </Box>

      {/* {isError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error instanceof ApiError
            ? error.message
            : "Unable to load hotels. Please try again later."}
        </Alert>
      )} */}

      {!isLoading && listings.length === 0 && (
        <Box sx={{ textAlign: "center" }}>
          <Zoom in>
            <Box
              component="img"
              src="/images/no-hotels.png"
              alt="No hotels found"
              sx={{
                display: "block",
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                mx: "auto",
              }}
            />
          </Zoom>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1.25rem", sm: "1.5rem" },
              mt: 2,
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            No results found
          </Typography>
          <Typography
            sx={{
              mt: 1,
              textAlign: "center",
              fontSize: { xs: "0.875rem", sm: "1rem" },
              maxWidth: "400px",
              mx: "auto",
            }}
            color="text.secondary"
          >
            We couldn't find any listings matching your search.
          </Typography>
        </Box>
      )}

      {data && data.totalPages > 1 && (
        <Stack sx={{ mt: 4, alignItems: "center" }}>
          <Pagination
            count={data.totalPages}
            page={page + 1}
            onChange={(_, value) => {
              const nextParams = new URLSearchParams(searchParams);
              if (value === 1) nextParams.delete("page");
              else nextParams.set("page", String(value));
              setSearchParams(nextParams);
            }}
            color="primary"
          />
        </Stack>
      )}
    </Box>
  );
}
