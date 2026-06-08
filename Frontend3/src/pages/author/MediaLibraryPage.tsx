import { useState, useEffect } from "react";

import {
  Grid,
  Card,
  CardMedia,
  CardActions,
  Box,
  Typography,
  CircularProgress,
  Paper,
  Stack,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  Tabs,
  Tab,
  Menu,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";

import {
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  FilterList as FilterIcon,
  Search as SearchIcon,
  Image as ImageIcon,
  VideoFile as VideoIcon,
  InsertDriveFile as FileIcon,
  MoreVert as MoreIcon,
  GridView as GridIcon,
  ViewList as ListIcon,
} from "@mui/icons-material";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

interface MediaItem {
  id: string;
  file_url: string;
  file_type: string;
  file_name: string;
  file_size: number;
  created_at: string;
}

export default function MediaLibraryPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);

  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");

  const [filterType, setFilterType] = useState<string>("all");

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [uploadDialog, setUploadDialog] = useState(false);

  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  const [uploading, setUploading] = useState(false);

  const [deleteDialog, setDeleteDialog] = useState(false);

  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    try {
      setLoading(true);

      const data = await import("../../services/mediaService").then((m) =>
        m.mediaService.getMyMedia()
      );

      setMedia(data || []);
    } catch (error) {
      console.error("Failed to load media:", error);

      toast.error("Failed to load media library");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFiles) return;

    setUploading(true);

    try {
      const formData = new FormData();

      Array.from(selectedFiles).forEach((file) => {
        formData.append("files", file);
      });

      const token = localStorage.getItem("access_token");

      const response = await fetch(
        "http://localhost:8000/api/v1/media/",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (response.ok) {
        toast.success("Files uploaded successfully");

        setUploadDialog(false);

        setSelectedFiles(null);

        loadMedia();
      } else {
        throw new Error("Upload failed");
      }
    } catch (error) {
      toast.error("Failed to upload files");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteMedia = async () => {
    if (!selectedMedia) return;

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/media/${selectedMedia.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        toast.success("Media deleted successfully");

        loadMedia();
      } else {
        throw new Error("Delete failed");
      }
    } catch (error) {
      toast.error("Failed to delete media");
    } finally {
      setDeleteDialog(false);

      setSelectedMedia(null);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;

    const sizes = ["Bytes", "KB", "MB", "GB"];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getMediaType = (type: string): string => {
    if (type.startsWith("image")) return "image";

    if (type.startsWith("video")) return "video";

    return "file";
  };

  const filteredMedia = media.filter((item) => {
    const matchesSearch = item.file_name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterType === "all" || getMediaType(item.file_type) === filterType;

    return matchesSearch && matchesFilter;
  });

  const mediaTypeTabs = [
    { label: "All", value: "all", icon: <FileIcon /> },
    { label: "Images", value: "image", icon: <ImageIcon /> },
    { label: "Videos", value: "video", icon: <VideoIcon /> },
  ];

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack spacing={4}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
                gutterBottom
              >
                Media Library
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
              >
                Upload and manage your images, videos, and files
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<UploadIcon />}
              onClick={() => setUploadDialog(true)}
              sx={{
                background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                px: 3,
              }}
            >
              Upload Files
            </Button>
          </Box>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: (theme) => `1px solid ${theme.palette.divider}`,
            }}
          >
            <Box
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                px: 2,
                pt: 2,
              }}
            >
              <Tabs
                value={filterType}
                onChange={(_, v) => setFilterType(v)}
              >
                {mediaTypeTabs.map((tab) => (
                  <Tab
                    key={tab.value}
                    label={tab.label}
                    value={tab.value}
                    icon={tab.icon}
                    iconPosition="start"
                  />
                ))}
              </Tabs>
            </Box>

            <Stack
              direction="row"
              spacing={2}
              sx={{ p: 2 }}
            >
              <TextField
                size="small"
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon color="action" />,
                }}
                sx={{ minWidth: 300 }}
              />

              <Box sx={{ flex: 1 }} />

              <Stack direction="row" spacing={1}>
                <IconButton
                  onClick={() => setViewMode("grid")}
                  color={viewMode === "grid" ? "primary" : "default"}
                >
                  <GridIcon />
                </IconButton>

                <IconButton
                  onClick={() => setViewMode("list")}
                  color={viewMode === "list" ? "primary" : "default"}
                >
                  <ListIcon />
                </IconButton>
              </Stack>
            </Stack>

            <Box sx={{ p: 2, pt: 0 }}>
              {filteredMedia.length === 0 ? (
                <Box
                  sx={{
                    py: 8,
                    textAlign: "center",
                  }}
                >
                  <FileIcon
                    sx={{ fontSize: 64, color: "text.disabled", mb: 2 }}
                  />

                  <Typography
                    variant="h6"
                    gutterBottom
                  >
                    No media files found
                  </Typography>

                  <Typography color="text.secondary">
                    {searchQuery || filterType !== "all"
                      ? "Try adjusting your search or filter"
                      : "Upload your first file to get started"}
                  </Typography>
                </Box>
              ) : (
                <Grid
                  container
                  spacing={2}
                >
                  {filteredMedia.map((item, index) => (
                    <Grid
                      key={item.id}
                      size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card
                          elevation={0}
                          sx={{
                            borderRadius: 2,
                            border: (theme) =>
                              `1px solid ${theme.palette.divider}`,
                            transition: "all 0.3s",
                            "&:hover": {
                              transform: "translateY(-4px)",
                              boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              position: "relative",
                              height: 200,
                              background: (theme) =>
                                theme.palette.mode === "dark"
                                  ? "rgba(30, 41, 59, 0.5)"
                                  : "rgba(248, 250, 252, 1)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {getMediaType(item.file_type) === "image" ? (
                              <CardMedia
                                component="img"
                                image={item.file_url}
                                alt={item.file_name}
                                sx={{
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />
                            ) : getMediaType(item.file_type) === "video" ? (
                              <>
                                <VideoIcon
                                  sx={{
                                    fontSize: 64,
                                    color: "primary.main",
                                  }}
                                />
                              </>
                            ) : (
                              <FileIcon
                                sx={{
                                  fontSize: 64,
                                  color: "text.disabled",
                                }}
                              />
                            )}

                            <Box
                              sx={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                              }}
                            >
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setAnchorEl(e.currentTarget);
                                  setSelectedMedia(item);
                                }}
                                sx={{
                                  background: "rgba(255,255,255,0.9)",
                                }}
                              >
                                <MoreIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          </Box>

                          <Box sx={{ p: 1.5 }}>
                            <Typography
                              variant="body2"
                              fontWeight={600}
                              noWrap
                            >
                              {item.file_name}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {formatFileSize(item.file_size)}
                            </Typography>
                          </Box>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Paper>
        </motion.div>
      </Stack>

      <Dialog
        open={uploadDialog}
        onClose={() => setUploadDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Upload Files</DialogTitle>

        <DialogContent>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            sx={{ py: 4, mb: 2 }}
          >
            {selectedFiles && selectedFiles.length > 0
              ? `${selectedFiles.length} file(s) selected`
              : "Choose Files"}
            <input
              type="file"
              hidden
              multiple
              onChange={(e) => setSelectedFiles(e.target.files)}
            />
          </Button>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Supported formats: Images (JPG, PNG, GIF), Videos (MP4, WebM)
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setUploadDialog(false)}>Cancel</Button>

          <Button
            variant="contained"
            onClick={handleFileUpload}
            disabled={!selectedFiles || uploading}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
      >
        <DialogTitle>Delete Media</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete "
            {selectedMedia?.file_name}"? This action cannot be undone.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleDeleteMedia}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem
          onClick={() => {
            if (selectedMedia) {
              window.open(selectedMedia.file_url, "_blank");
            }
            setAnchorEl(null);
          }}
        >
          <DownloadIcon sx={{ mr: 1 }} /> Download
        </MenuItem>

        <MenuItem
          onClick={() => {
            setDeleteDialog(true);
            setAnchorEl(null);
          }}
        >
          <DeleteIcon sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>
    </Box>
  );
}
