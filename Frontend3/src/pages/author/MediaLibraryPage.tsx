import { Grid, Card, CardMedia, Box, Typography, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { mediaService } from "../../services/mediaService";

export default function MediaLibraryPage() {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await mediaService.getMyMedia();
        setMedia(data);
      } catch (error) {
        console.error("Failed to load media:", error);
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={4} maxWidth="1200px" mx="auto">
      <Typography variant="h4" mb={4} fontWeight="bold">
        Media Library
      </Typography>

      {media.length === 0 ? (
        <Typography color="text.secondary">No media found in your library.</Typography>
      ) : (
        <Grid container spacing={3}>
          {media.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  height: "100%", // Ensures all cards match height even if content sizes vary
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 4,
                  },
                }}
              >
                {item.file_type?.startsWith("image") ? (
                  <CardMedia
                    component="img"
                    height="200" // Hardcoded height fixes layout shift and forces loading bounding box
                    image={item.file_url}
                    alt="Library asset"
                    sx={{ 
                      objectFit: "cover",
                      backgroundColor: "grey.100" 
                    }}
                    onError={(e) => {
                      // Fallback if the image URL fails to resolve or returns a 403/404
                      (e.target as HTMLImageElement).src = "https://placehold.co";
                    }}
                  />
                ) : (
                  <CardMedia
                    component="video"
                    height="200"
                    src={item.file_url}
                    controls
                    sx={{ 
                      objectFit: "cover",
                      backgroundColor: "black" 
                    }}
                  />
                )}
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
