// import {
//   Grid,
//   Card,
//   CardMedia,
//   Box,
//   Typography,
//   alpha,
//   Skeleton,
// } from "@mui/material";
// import {
//   PermMedia,
//   Image,
//   PlayArrow,
// } from "@mui/icons-material";
// import { useEffect, useState } from "react";
// import { mediaService } from "../../services/mediaService";

// export default function MediaLibraryPage() {
//   const [media, setMedia] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const data = await mediaService.getMyMedia();
//         setMedia(data);
//       } catch (error) {
//         console.error("Failed to load media:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     void load();
//   }, []);

//   return (
//     <Box>
//       <Box sx={{ mb: 3 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
//           Media Library
//         </Typography>
//         <Typography variant="body2" color="text.secondary">
//           {media.length} {media.length === 1 ? "item" : "items"} in your library
//         </Typography>
//       </Box>

//       {loading ? (
//         <Grid container spacing={1.5}>
//           {Array.from({ length: 6 }).map((_, i) => (
//             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
//               <Skeleton variant="rounded" height={220} sx={{ borderRadius: 2 }} />
//             </Grid>
//           ))}
//         </Grid>
//       ) : media.length === 0 ? (
//         <Card sx={{ borderRadius: 2 }}>
//           <CardMedia sx={{ p: 6, textAlign: "center" }}>
//             <PermMedia sx={{ fontSize: 48, color: "text.secondary", mb: 1.5 }} />
//             <Typography variant="h6" color="text.secondary" sx={{ mb: 0.5 }}>
//               No media yet
//             </Typography>
//             <Typography variant="body2" color="text.secondary">
//               Upload images or videos in the post editor
//             </Typography>
//           </CardMedia>
//         </Card>
//       ) : (
//         <Grid container spacing={1.5}>
//           {media.map((item) => (
//             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
//               <Card
//                 sx={{
//                   borderRadius: 2,
//                   border: "1px solid",
//                   borderColor: "divider",
//                   overflow: "hidden",
//                   height: "100%",
//                   display: "flex",
//                   flexDirection: "column",
//                   transition: "border-color 0.15s ease",
//                   "&:hover": {
//                     borderColor: alpha("#2563eb", 0.3),
//                   },
//                 }}
//               >
//                 {item.file_type?.startsWith("image") ? (
//                   <Box sx={{ position: "relative", flex: 1, minHeight: 200, bgcolor: "grey.100" }}>
//                     <CardMedia
//                       component="img"
//                       image={item.file_url}
//                       alt="Library asset"
//                       sx={{
//                         width: "100%",
//                         height: 200,
//                         objectFit: "cover",
//                         display: "block",
//                       }}
//                       onError={(e) => {
//                         (e.target as HTMLImageElement).src = "https://placehold.co/400x200?text=Image";
//                       }}
//                     />
//                     <Box
//                       sx={{
//                         position: "absolute",
//                         top: 8,
//                         left: 8,
//                         px: 1,
//                         py: 0.25,
//                         borderRadius: 1,
//                         bgcolor: alpha("#000", 0.6),
//                         color: "#fff",
//                         fontSize: "0.65rem",
//                         fontWeight: 600,
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 0.5,
//                       }}
//                     >
//                       <Image sx={{ fontSize: 12 }} />
//                       Image
//                     </Box>
//                   </Box>
//                 ) : (
//                   <Box sx={{ position: "relative", flex: 1, minHeight: 200, bgcolor: "grey.900", display: "flex", alignItems: "center", justifyContent: "center" }}>
//                     <CardMedia
//                       component="video"
//                       src={item.file_url}
//                       controls
//                       sx={{
//                         width: "100%",
//                         height: 200,
//                         objectFit: "cover",
//                         display: "block",
//                       }}
//                     />
//                     <Box
//                       sx={{
//                         position: "absolute",
//                         top: 8,
//                         left: 8,
//                         px: 1,
//                         py: 0.25,
//                         borderRadius: 1,
//                         bgcolor: alpha("#000", 0.6),
//                         color: "#fff",
//                         fontSize: "0.65rem",
//                         fontWeight: 600,
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 0.5,
//                         pointerEvents: "none",
//                       }}
//                     >
//                       <PlayArrow sx={{ fontSize: 12 }} />
//                       Video
//                     </Box>
//                   </Box>
//                 )}
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       )}
//     </Box>
//   );
// }
import {
  Grid, 
  Card,
  CardMedia,
  Box,
  alpha,
  Skeleton,
  IconButton,
  Tooltip,
  useTheme,
} from "@mui/material";
import {
  PermMedia,
  Image,
  PlayArrow,
  DeleteOutlined,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { mediaService } from "../../services/mediaService";
import PageHeader from "../../components/ui/PageHeader";
import PageIntro from "../../components/ui/PageIntro";
import EmptyState from "../../components/ui/EmptyState";

export default function MediaLibraryPage() {
  const theme = useTheme();
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await mediaService.getMyMedia();
        setMedia(data);
      } catch (error) {
        console.error("Failed to load media:", error);
        toast.error("Failed to fetch media assets");
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  // 🚀 DELETE HANDLER
  const handleDelete = async (mediaId: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this media asset?");
    if (!confirmDelete) return;

    try {
      // 1. Fire the remote background database eviction request
      await mediaService.deleteMedia(mediaId);
      
      // 2. Clear state variables immediately for seamless interactive response loops
      setMedia((prev) => prev.filter((item) => item.id !== mediaId));
      toast.success("Media deleted successfully");
    } catch (error) {
      console.error("Failed to delete asset:", error);
      toast.error("Failed to delete media asset. Please try again.");
    }
  };

  return (
    <Box>
      <PageHeader
        title="Media Library"
        subtitle={`${media.length} ${media.length === 1 ? "asset" : "assets"}`}
        description="All images and videos uploaded through the post editor live here. Hover a card to delete assets you no longer need."
      />

      <PageIntro icon={<PermMedia sx={{ fontSize: 20 }} />}>
        Upload media directly inside a post using image or video blocks. Files are stored
        securely in cloud storage and can be reused across multiple articles.
      </PageIntro>

      {loading ? (
        <Grid container spacing={1.5}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
              <Skeleton variant="rounded" height={220} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      ) : media.length === 0 ? (
        <EmptyState
          icon={PermMedia}
          title="No media yet"
          description="Upload images or videos while editing a post — they'll appear here automatically."
          actionLabel="Open Workspace"
          onAction={() => window.location.assign("/app/workspace")}
        />
      ) : (
        <Grid container spacing={1.5}>
          {media.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
              <Card
                sx={{
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative", // 🚀 Required to let children absolute-position themselves
                  transition: "all 0.2s ease",
                  "& .delete-btn": {
                    opacity: 0, // Hidden by default
                    transform: "scale(0.9)",
                    transition: "all 0.2s ease",
                  },
                  "&:hover": {
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                    "& .delete-btn": {
                      opacity: 1, // 🚀 Shows cleanly on parent card mouse hover
                      transform: "scale(1)",
                    },
                  },
                }}
              >
                {/* 🚀 ABSOLUTE WRAPPED DELETE ACTION TRIGGER BUTTON */}
                <Box
                  className="delete-btn"
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    zIndex: 10,
                  }}
                >
                  <Tooltip title="Delete Media" placement="left">
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(item.id)}
                      sx={{
                        bgcolor: alpha("#ef4444", 0.9),
                        color: "#ffffff",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                        "&:hover": {
                          bgcolor: "#dc2626",
                        },
                      }}
                    >
                      <DeleteOutlined sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                </Box>

                {item.file_type?.startsWith("image") ? (
                  <Box sx={{ position: "relative", flex: 1, minHeight: 200, bgcolor: "grey.100" }}>
                    <CardMedia
                      component="img"
                      image={item.file_url}
                      alt="Library asset"
                      sx={{
                        width: "100%",
                        height: 200,
                        objectFit: "cover",
                        display: "block",
                      }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://placehold.co/400x200?text=Image";
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                        bgcolor: alpha("#000", 0.6),
                        color: "#fff",
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <Image sx={{ fontSize: 12 }} />
                      Image
                    </Box>
                  </Box>
                ) : (
                  <Box sx={{ position: "relative", flex: 1, minHeight: 200, bgcolor: "grey.900", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CardMedia
                      component="video"
                      src={item.file_url}
                      controls
                      sx={{
                        width: "100%",
                        height: 200,
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                        bgcolor: alpha("#000", 0.6),
                        color: "#fff",
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        pointerEvents: "none",
                      }}
                    >
                      <PlayArrow sx={{ fontSize: 12 }} />
                      Video
                    </Box>
                  </Box>
                )}
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
