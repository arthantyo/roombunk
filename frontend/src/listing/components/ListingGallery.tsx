import { Box, Button } from "@mui/material";
import { GridView } from "@mui/icons-material";

const galleryImages = [
  "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
];

export default function ListingGallery({ title }: { title: string }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.55fr 1fr" },
        gridTemplateRows: {
          xs: "clamp(240px, 78vw, 520px)",
          md: "clamp(420px, 42vw, 560px)",
        },
        gap: 1.2,
        mb: 3,
      }}
    >
      <Box
        sx={{
          position: "relative",
          minWidth: 0,
          minHeight: 0,
        }}
      >
        <Box
          component="img"
          src={galleryImages[0]}
          alt={title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: { xs: "1.5rem", md: "3em 0 0 3rem" },
            display: "block",
            boxShadow: "0 28px 50px rgba(0, 0, 0, 0.08)",
          }}
        />
        <Button
          variant="contained"
          startIcon={<GridView fontSize="small" />}
          sx={{
            display: { xs: "inline-flex", md: "none" },
            position: "absolute",
            right: 12,
            bottom: 12,
            borderRadius: 1.5,
            px: 1.5,
            py: 0.8,
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            color: "#222222",
            boxShadow: "0 4px 14px rgba(0, 0, 0, 0.18)",
            textTransform: "none",
            fontWeight: 400,
            "&:hover": { backgroundColor: "#ffffff" },
          }}
        >
          Show photos
        </Button>
      </Box>

      <Box
        sx={{
          display: { xs: "none", md: "grid" },
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 1.2,
          height: "100%",
        }}
      >
        {galleryImages.slice(1, 5).map((image, index) => (
          <Box
            key={`${image}-${index}`}
            component="img"
            src={image}
            alt={`${title} photo ${index + 1}`}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius:
                index === 1 ? "0 3rem 0 0" : index === 3 ? "0 0 3rem 0" : "0",
              display: "block",
              boxShadow: "0 22px 40px rgba(0, 0, 0, 0.06)",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
