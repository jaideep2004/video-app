import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
} from "@mui/material";
import {
  AccessTime as AccessTimeIcon,
  Visibility as VisibilityIcon,
  PlayArrow as PlayArrowIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from "@mui/icons-material";
import Header from "./Header";
import Footer from "./Footer";
import { formatDuration, formatViews } from "../utils/timeFormatter";
import api from "../services/api";
import { useTheme } from "../contexts/ThemeContext";

const HomePage = () => {
  const [videos, setVideos] = useState([]);
  const [allVideos, setAllVideos] = useState([]);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const videoRefs = useRef({});
  const navigate = useNavigate();
  const location = useLocation();
  const { mode } = useTheme();

  // Get unique categories from all videos
  const getUniqueCategories = (videos) => {
    const categorySet = new Set(["All"]);
    
    videos.forEach(video => {
      // If video has categories array, use it
      if (video.categories && Array.isArray(video.categories)) {
        video.categories.forEach(category => {
          if (category.trim()) {
            categorySet.add(category.trim());
          }
        });
      } 
      // Fallback to single category field
      else if (video.category) {
        categorySet.add(video.category);
      }
    });
    
    return Array.from(categorySet);
  };

  // Define categories state
  const [categories, setCategories] = useState(["All"]);

  useEffect(() => {
    fetchVideos();
  }, []);

  // Handle search query from URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const query = urlParams.get("q");
    if (query) {
      handleSearch(query);
    }
  }, [location.search]);

  const fetchVideos = async () => {
    try {
      const response = await api.get("/videos");
      setAllVideos(response.data);
      setVideos(response.data);
      // Update categories based on videos
      setCategories(getUniqueCategories(response.data));
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  const handleSearch = async (query) => {
    if (query && query.trim()) {
      try {
        const response = await api.get(`/videos/search?q=${query}`);
        setVideos(response.data);
      } catch (error) {
        console.error("Error searching videos:", error);
      }
    } else {
      setVideos(allVideos);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setVideos(allVideos);
    } else {
      const filteredVideos = allVideos.filter((video) => {
        // Check if video has categories array
        if (video.categories && Array.isArray(video.categories)) {
          return video.categories.some(cat => cat === category);
        } 
        // Fallback to single category field
        else {
          return video.category === category;
        }
      });
      setVideos(filteredVideos);
    }
  };

  const handleMouseEnter = (videoId) => {
    setHoveredVideo(videoId);
    // Play the video preview after a short delay to ensure ref is set
    setTimeout(() => {
      if (videoRefs.current[videoId]) {
        videoRefs.current[videoId]
          .play()
          .then(() => {
            console.log("Video playing successfully");
          })
          .catch((e) => {
            console.log("Auto-play prevented:", e);
          });
      } else {
        console.log("Video ref not available for:", videoId);
      }
    }, 10);
  };

  const handleMouseLeave = (videoId) => {
    setHoveredVideo(null);
    // Pause the video preview
    if (videoRefs.current[videoId]) {
      videoRefs.current[videoId].pause();
      videoRefs.current[videoId].currentTime = 0;
    }
  };

  const handleVideoRef = (el, videoId) => {
    if (el) {
      videoRefs.current[videoId] = el;
      // If this video is currently hovered, play it
      if (hoveredVideo === videoId) {
        el.play()
          .then(() => {
            console.log("Video playing successfully via ref");
          })
          .catch((e) => {
            console.log("Auto-play prevented via ref:", e);
          });
      }
    }
  };

  const formatUploadDate = (date) => {
    const now = new Date();
    const uploadDate = new Date(date);
    const diffTime = Math.abs(now - uploadDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  };

  // Refs for scrollable category chips
  const categoryContainerRef = useRef(null);
  
  // Handle scrolling for category chips
  const scrollCategories = (direction) => {
    if (categoryContainerRef.current) {
      const scrollAmount = 200;
      const newScrollPosition = direction === 'left' 
        ? categoryContainerRef.current.scrollLeft - scrollAmount
        : categoryContainerRef.current.scrollLeft + scrollAmount;
        
      categoryContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div
      style={{
        backgroundColor: mode === "dark" ? "#121212" : "#f9f9f9",
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header onSearch={handleSearch} />
      <Container
        sx={{
          mt: { xs: 1, sm: 2 },
          mb: { xs: 2, sm: 4 },
          width: "100%",
          maxWidth: "none !important",
          flex: 1,
          px: { xs: 1, sm: 0 },
        }}
      >
        {/* Category Chips with Navigation Buttons */}
        <Box sx={{ mb: 2, display: "flex", alignItems: "center" }}>
          {/* Left Navigation Button */}
          <IconButton
            onClick={() => scrollCategories('left')}
            sx={{
              display: { xs: 'flex', md: 'flex' },
              backgroundColor: mode === "dark" ? "#333333" : "white",
              borderRadius: "50%",
              width: { xs: 32, sm: 36 },
              height: { xs: 32, sm: 36 },
              minWidth: { xs: 32, sm: 36 },
              minHeight: { xs: 32, sm: 36 },
              mr: 1,
              left: { xs: "0px", sm: "20px" },
              boxShadow: mode === "dark" ? "0 2px 4px rgba(0,0,0,0.3)" : "0 2px 4px rgba(0,0,0,0.1)",
              "&:hover": {
                backgroundColor: mode === "dark" ? "#444444" : "#f0f0f0",
              },
            }}
          >
            <ChevronLeftIcon 
              sx={{ 
                color: mode === "dark" ? "#ffffff" : "#000000",
                fontSize: { xs: 20, sm: 24 }
              }} 
            />
          </IconButton>
          
          {/* Scrollable Category Chips Container */}
          <Box
            ref={categoryContainerRef}
            sx={{
              display: "flex",
              overflowX: "hidden",
              justifyContent: { xs: "flex-start", sm: "center"},
              pb: 1,
              flex: 1,
              px: { xs: 0.5, sm: 0 },
              // Set max width to ensure only 1-2 chips visible on mobile
              maxWidth: { xs: "265px", sm: "270px", md: "none" },
              // Hide scrollbar
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": {
                display: "none",
              },
              msOverflowStyle: "none",
            }}
          >
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => handleCategoryChange(category)}
                sx={{
                  mr: 1,
                  flexShrink: 0,
                  backgroundColor:
                    selectedCategory === category
                      ? "#fd5658"
                      : mode === "dark"
                      ? "#333333"
                      : "white",
                  color: mode === "dark" ? "#ffffff" : "#000000",
                  fontWeight: selectedCategory === category ? "bold" : "normal",
                  fontSize: { xs: "12px", sm: "14px" },
                  height: { xs: 28, sm: 32 },
                  "&:hover": {
                    backgroundColor:
                      selectedCategory === category
                        ? "#fd5658"
                        : mode === "dark"
                        ? "#444444"
                        : "#d0d0d0",
                        color: mode === "dark" ? "#ffffff" : "white",
                  },
                  "&:active":{
                    backgroundColor: mode === "dark" ? "#333333" : "#f0f0f0",
                    color: mode === "dark" ? "#ffffff" : "white !important",
                    boxShadow: "none",
                    border: "none",
                  }
                }}
              />
            ))}
          </Box>
          
          {/* Right Navigation Button */}
          <IconButton
            onClick={() => scrollCategories('right')}
            sx={{
              display: { xs: 'flex', md: 'flex' },
              backgroundColor: mode === "dark" ? "#333333" : "white",
              borderRadius: "50%",
              width: { xs: 32, sm: 36 },
              height: { xs: 32, sm: 36 },
              minWidth: { xs: 32, sm: 36 },
              minHeight: { xs: 32, sm: 36 },
              ml: 1,
               left: { xs: "0px", sm: "-28px" },
              boxShadow: mode === "dark" ? "0 2px 4px rgba(0,0,0,0.3)" : "0 2px 4px rgba(0,0,0,0.1)",
              "&:hover": {
                backgroundColor: mode === "dark" ? "#444444" : "#f0f0f0",
              },
            }}
          >
            <ChevronRightIcon 
              sx={{ 
                color: mode === "dark" ? "#ffffff" : "#000000",
                fontSize: { xs: 20, sm: 24 }
              }} 
            />
          </IconButton>
        </Box>

        <Grid
          container
          spacing={2}
          style={{ width: "100% !important", justifyContent: "center" }}
        >
          {videos.map((video) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              lg={3}
              xl={2.4}
              key={video._id}
              sx={{
                // Remove the minWidth constraint for better mobile responsiveness
                minWidth: { xs: "100%", sm: "350px" },
              }}
            >
              <Card
                sx={{
                  cursor: "pointer",
                  height: "100%",
                  borderRadius: "12px",
                  boxShadow: "none",
                  backgroundColor: mode === "dark" ? "transparent" : "transparent",
                  color: mode === "dark" ? "#ffffff" : "#000000",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-2px)",
                  },
                }}
                onClick={() => navigate(`/video/${video._id}`)}
                onMouseEnter={() => handleMouseEnter(video._id)}
                onMouseLeave={() => handleMouseLeave(video._id)}
              >
                <Box sx={{ position: "relative" }}>
                  {hoveredVideo === video._id ? (
                    <Box
                      sx={{
                        position: "relative",
                        paddingTop: "56.25%",
                        backgroundColor: "#000",
                      }}
                    >
                      <video
                        ref={(el) => handleVideoRef(el, video._id)}
                        src={video.fileUrl}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        muted
                        loop
                        playsInline
                      />
                    </Box>
                  ) : (
                    <>
                      <CardMedia
                        component="img"
                        // Make image height responsive
                        sx={{ 
                          height: { xs: "200px", sm: "185px" },
                          objectFit: "cover", 
                          borderRadius: "12px" 
                        }}
                        image={video.thumbnailUrl}
                        alt={video.title}
                      />
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 8,
                          right: 8,
                          backgroundColor: "rgba(0,0,0,0.8)",
                          color: "white",
                          padding: "2px 4px",
                          borderRadius: "2px",
                          fontSize: "12px",
                          fontWeight: "500",
                        }}
                      >
                        {formatDuration(video.duration)}
                      </Box>
                    </>
                  )}
                  {hoveredVideo === video._id && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "rgba(0,0,0,0.3)",
                      }}
                    >
                      <IconButton
                        sx={{
                          backgroundColor: "rgba(255,255,255,0.9)",
                          "&:hover": {
                            backgroundColor: "rgba(255,255,255,1)",
                          },
                        }}
                      >
                        <PlayArrowIcon
                          sx={{ color: "#fd5658", fontSize: 40 }}
                        />
                      </IconButton>
                    </Box>
                  )}
                </Box>
                <CardContent
                  sx={{ 
                    paddingBottom: "16px !important", 
                    padding: { xs: "12px", sm: "12px" } 
                  }}
                >
                  <Box sx={{ display: "flex" }}>
                    <Box sx={{ mr: 2 }}>
                      <Box
                        sx={{
                          width: { xs: 32, sm: 36 },
                          height: { xs: 32, sm: 36 },
                          borderRadius: "50%",
                          backgroundColor: "transparent",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                          color: mode === "dark" ? "#ffffff" : "#666",
                          fontSize: { xs: "12px", sm: "14px" },
                        }}
                      >
                        <img 
                          src="images/video-logo.png" 
                          alt="VideoMaxPlay"  
                          style={{ width: "40px" }} 
                        />
                      </Box>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="body1"
                        component="div"
                        sx={{
                          fontWeight: "500",
                          mb: 0.5,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          color: mode === "dark" ? "#ffffff" : "#000000",
                          lineHeight: "1.4",
                          fontSize: { xs: "13px", sm: "14px" },
                        }}
                      >
                        {video.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          mb: 0.5,
                          color: mode === "dark" ? "#aaaaaa" : "#606060",
                          fontSize: { xs: "12px", sm: "13px" },
                        }}
                      >
                        VideoMaxPlay
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                        <Typography
                          variant="body2"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            color: mode === "dark" ? "#aaaaaa" : "#606060",
                            fontSize: { xs: "11px", sm: "12px" },
                          }}
                        >
                          <VisibilityIcon sx={{ fontSize: { xs: "10px", sm: "12px" }, mr: 0.5 }} />
                          {formatViews(video.views)}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mx: 0.5,
                            color: mode === "dark" ? "#aaaaaa" : "#606060",
                            fontSize: { xs: "11px", sm: "12px" },
                          }}
                        >
                          •
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            color: mode === "dark" ? "#aaaaaa" : "#606060",
                            fontSize: { xs: "11px", sm: "12px" },
                          }}
                        >
                          <AccessTimeIcon sx={{ fontSize: { xs: "10px", sm: "12px" }, mr: 0.5 }} />
                          {formatUploadDate(
                            video.customUploadDate || video.uploadedAt
                          )}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </div>
  );
};

export default HomePage;
