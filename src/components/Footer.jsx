import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Container, Grid, Typography, Link, Divider } from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";
import { VideoLibrary as VideoLibraryIcon } from "@mui/icons-material";

const Footer = () => {
  const navigate = useNavigate();
  const { mode } = useTheme();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-us" },
    { name: "Contact", path: "/contact-us" },
  ];

  const legalLinks = [
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Disclaimer", path: "/disclaimer" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: mode === "dark" ? "#1e1e1e" : "#ffffff",
        color: mode === "dark" ? "#ffffff" : "#000000",
        py: { xs: 3, sm: 4 },
        borderTop: `1px solid ${mode === "dark" ? "#333333" : "#e0e0e0"}`,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Logo and Description */}
          <Grid item xs={12} sm={6} md={4}>
            <Box sx={{ 
              display: "flex", 
              justifyContent: { xs: "center", sm: "flex-start" },
              mb: 2 
            }}>
              <a href="/">
                <img 
                  src="/images/video-logo.png" 
                  style={{ 
                    width: "80px",
                    height: "auto"
                  }} 
                  alt="VideoMaxPlay Logo"
                />
              </a>
            </Box>
            <Typography
              variant="body2"
              sx={{
                textAlign: { xs: "center", sm: "left" },
                color: mode === "dark" ? "#cccccc" : "#666666",
                maxWidth: { xs: "100%", sm: "80%" },
                mx: { xs: "auto", sm: 0 }
              }}
            >
              Your premier destination for video streaming and entertainment.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={3} md={4}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: "bold",
                mb: 2,
                color: "#fd5658",
                textAlign: { xs: "left", sm: "center", md: "left" },
              }}
            >
              Quick Links
            </Typography>
            <Box
              component="ul"
              sx={{ 
                listStyle: "none", 
                p: 0, 
                m: 0,
              }}
            >
              {quickLinks.map((link, index) => (
                <Box component="li" key={index} sx={{ mb: 1 }}>
                  <Link
                    component="button"
                    variant="body2"
                    onClick={() => handleNavigation(link.path)}
                    sx={{
                      color: mode === "dark" ? "#cccccc" : "#333333",
                      textDecoration: "none",
                      textAlign: { xs: "left", sm: "center", md: "left" },
                      p: 0,
                      display: "block",
                      width: "100%",
                      "&:hover": {
                        textDecoration: "underline",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    {link.name}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Legal Links */}
          <Grid item xs={6} sm={3} md={4}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: "bold",
                mb: 2,
                color: "#fd5658",
                textAlign: { xs: "left", sm: "center", md: "left" },
              }}
            >
              Legal
            </Typography>
            <Box
              component="ul"
              sx={{ 
                listStyle: "none", 
                p: 0, 
                m: 0,
              }}
            >
              {legalLinks.map((link, index) => (
                <Box component="li" key={index} sx={{ mb: 1 }}>
                  <Link
                    component="button"
                    variant="body2"
                    onClick={() => handleNavigation(link.path)}
                    sx={{
                      color: mode === "dark" ? "#cccccc" : "#333333",
                      textDecoration: "none",
                      textAlign: { xs: "left", sm: "center", md: "left" },
                      p: 0,
                      display: "block",
                      width: "100%",
                      "&:hover": {
                        textDecoration: "underline",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    {link.name}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 3,
            backgroundColor: mode === "dark" ? "#333333" : "#e0e0e0",
          }}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pt: 1
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: mode === "dark" ? "#999999" : "#666666",
              textAlign: "center",
              fontSize: { xs: "0.75rem", sm: "0.875rem" }
            }}
          >
            © {new Date().getFullYear()} VideoMaxPlay. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;