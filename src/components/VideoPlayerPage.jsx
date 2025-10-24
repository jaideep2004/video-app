import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
  Button,
  Divider,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  ThumbUp as ThumbUpIcon,
  ArrowBack as ArrowBackIcon,
  Visibility as VisibilityIcon,
  AccessTime as AccessTimeIcon,
  Person as PersonIcon,
  Share as ShareIcon,
} from "@mui/icons-material";
import Header from "./Header";
import {
  formatDuration,
  formatViews,
  formatUploadDate,
} from "../utils/timeFormatter";
import api from "../services/api";
import { useTheme } from "../contexts/ThemeContext";
import Footer from "./Footer";

const VideoPlayerPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const { mode } = useTheme();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  useEffect(() => {
    fetchVideo();
    fetchRelatedVideos();
    incrementViewCount();
  }, [id]);

  const fetchVideo = async () => {
    try {
      const response = await api.get(`/videos/${id}`);
      setVideo(response.data);
    } catch (error) {
      console.error("Error fetching video:", error);
    }
  };

  const fetchRelatedVideos = async () => {
    try {
      const response = await api.get("/videos");
      // Filter out the current video and take first 4
      const related = response.data.filter((v) => v._id !== id).slice(0, 4);
      setRelatedVideos(related);
    } catch (error) {
      console.error("Error fetching related videos:", error);
    }
  };

  const incrementViewCount = async () => {
    try {
      await api.patch(`/videos/${id}/view`);
    } catch (error) {
      console.error("Error incrementing view count:", error);
    }
  };

  const handleLike = async () => {
    try {
      const response = await api.patch(`/videos/${id}/like`);
      setVideo(response.data);
    } catch (error) {
      console.error("Error liking video:", error);
    }
  };

  const handleShare = async () => {
    const videoUrl = `${window.location.origin}/video/${id}`;
    
    try {
      if (navigator.share) {
        // Use Web Share API if available
        await navigator.share({
          title: video.title,
          url: videoUrl,
        });
      } else {
        // Fallback to clipboard API
        await navigator.clipboard.writeText(videoUrl);
        setSnackbarMessage("Link copied to clipboard!");
        setSnackbarOpen(true);
      }
    } catch (error) {
      // Fallback for older browsers
      try {
        const textArea = document.createElement("textarea");
        textArea.value = videoUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setSnackbarMessage("Link copied to clipboard!");
        setSnackbarOpen(true);
      } catch (copyError) {
        setSnackbarMessage("Failed to copy link");
        setSnackbarOpen(true);
      }
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  if (!video) {
    return (
      <div
        style={{
          backgroundColor: mode === "dark" ? "#121212" : "#f9f9f9",
          minHeight: "100vh",
        }}
      >
        <Header />
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <div>Loading...</div>
        </Container>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: mode === "dark" ? "#121212" : "#f9f9f9",
        minHeight: "100vh",
        minWidth: "100vw",
      }}
    >
      <Header />
      <Container sx={{ mt: 2, mb: 4 }} style={{ maxWidth: "1400px" }}>
        {/* <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
          sx={{
            mb: 2,
            backgroundColor: "#fd5658",
            color: "#ffffff",
            "&:hover": {
              backgroundColor: "#e04d4f",
            },
            borderRadius: "20px",
            textTransform: "none",
            padding: "6px 16px",
          }}
        >
          Back to Home
        </Button> */}

        <Grid container spacing={3} sx={{flexDirection:{xs:"column", md:"row"}}}>
          <Grid item xs={12} md={8} style={{ flex: "1" }}>
            <Card
              sx={{
                borderRadius: "12px",
                boxShadow: "none",
                backgroundColor: mode === "dark" ? "#0f0f0f" : "#ffffff",
                color: mode === "dark" ? "#ffffff" : "#000000",
              }}
            >
              <Box sx={{ position: "relative", paddingTop: "56.25%" }}>
                <video
                  src={video.fileUrl}
                  controls
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    borderRadius: "12px",
                  }}
                />
              </Box>
              <CardContent>
                <Typography
                  variant="h5"
                  gutterBottom
                  sx={{
                    fontWeight: "bold",
                    color: mode === "dark" ? "#ffffff" : "#000000",
                  }}
                >
                  {video.title}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", mr: 3 }}>
                    <VisibilityIcon
                      sx={{
                        fontSize: "16px",
                        mr: 1,
                        color: mode === "dark" ? "#bbbbbb" : "#666",
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ color: mode === "dark" ? "#cccccc" : "#666" }}
                    >
                      {formatViews(video.views)} views
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <AccessTimeIcon
                      sx={{
                        fontSize: "16px",
                        mr: 1,
                        color: mode === "dark" ? "#bbbbbb" : "#666",
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ color: mode === "dark" ? "#cccccc" : "#666" }}
                    >
                      {formatUploadDate(
                        video.customUploadDate || video.uploadedAt
                      )}{" "}
                      {(video.customUploadDate || video.uploadedAt) &&
                        `(${new Date(
                          video.customUploadDate || video.uploadedAt
                        ).toLocaleDateString("en-GB")})`}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={handleShare}
                      sx={{
                        ml: 1,
                        color: mode === "dark" ? "#bbbbbb" : "#666",
                        "&:hover": {
                          backgroundColor: mode === "dark" ? "#333333" : "#e0e0e0",
                        },
                      }}
                    >
                      <ShareIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>

                <Divider
                  sx={{
                    my: 2,
                    backgroundColor: mode === "dark" ? "#333333" : "#e0e0e0",
                  }}
                />

                {video.description && (
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        whiteSpace: "pre-line",
                        color: mode === "dark" ? "#dddddd" : "#000000",
                      }}
                    >
                      {video.description}
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4} style={{ flex: "0.45" }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                fontWeight: "500",
                mb: 2,
                color: mode === "dark" ? "#ffffff" : "#0f0f0f",
              }}
            >
              Related Videos
            </Typography>
            {relatedVideos.map((relatedVideo) => (
              <Card
                key={relatedVideo._id}
                sx={{
                  mb: 2,
                  cursor: "pointer",
                  borderRadius: "12px",
                  boxShadow: "none",
                  backgroundColor: "transparent",
                  color: mode === "dark" ? "#ffffff" : "#000000",
                  "&:hover": {
                    backgroundColor:
                      mode === "dark"
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.05)",
                  },
                }}
                onClick={() => navigate(`/video/${relatedVideo._id}`)}
              >
                <Box sx={{ display: "flex" }}>
                  <Box sx={{ position: "relative" }}>
                    <CardMedia
                      component="img"
                      sx={{ width: 168, height: 94, objectFit: "cover" }}
                      image={relatedVideo.thumbnailUrl}
                      alt={relatedVideo.title}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: "4px",
                        right: "4px",
                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                        color: "white",
                        padding: "2px 4px",
                        borderRadius: "2px",
                        fontSize: "11px",
                        fontWeight: "500",
                      }}
                    >
                      {formatDuration(relatedVideo.duration)}
                    </Box>
                  </Box>
                  <CardContent
                    sx={{
                      flex: 1,
                      py: 1,
                      px: 2,
                      "&:last-child": { pb: 1 },
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: "500",
                        mb: 0.5,
                        color: mode === "dark" ? "#ffffff" : "#0f0f0f",
                        lineHeight: "1.4",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {relatedVideo.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: mode === "dark" ? "#aaaaaa" : "#606060",
                        display: "block",
                        mb: 0.5,
                      }}
                    >
                      VideoMaxPlay
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: mode === "dark" ? "#aaaaaa" : "#606060",
                        }}
                      >
                        {formatViews(relatedVideo.views)}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          mx: 0.5,
                          color: mode === "dark" ? "#aaaaaa" : "#606060",
                        }}
                      >
                        •
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: mode === "dark" ? "#aaaaaa" : "#606060",
                        }}
                      >
                        {formatUploadDate(
                          relatedVideo.customUploadDate ||
                            relatedVideo.uploadedAt
                        )}{" "}
                       
                      </Typography>
                    </Box>
                  </CardContent>
                </Box>
              </Card>
            ))}
          </Grid>
        </Grid>
      </Container>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
      <Footer />
    </div>
  );
};

export default VideoPlayerPage;
