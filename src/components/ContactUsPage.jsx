import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from "@mui/material";
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import Header from "./Header";
import { useTheme } from "../contexts/ThemeContext";
import Footer from "./Footer";


const ContactUsPage = () => {
  const navigate = useNavigate();
  const { mode } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <EmailIcon />,
      title: "Email Us",
      content: "support@videomaxplay.com",
      description: "Our support team will respond within 24 hours",
    },
    {
      icon: <PhoneIcon />,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      description: "Monday to Friday from 9AM to 5PM EST",
    },
    {
      icon: <LocationIcon />,
      title: "Visit Us",
      content: "123 Music Street, Melody City",
      description: "Our headquarters and main studio",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send the form data to a server here
    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div
      style={{
        backgroundColor: mode === "dark" ? "#121212" : "#f9f9f9",
        minHeight: "100vh",
        minWidth: "100vw",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Blobs */}
      <div
        style={{
          position: "absolute",
          top: "-50px",
          left: "-50px",
          width: "300px",
          height: "300px",
          background:
            mode === "dark"
              ? "rgba(253, 86, 88, 0.1)"
              : "rgba(253, 86, 88, 0.15)",
          borderRadius: "50%",
          filter: "blur(60px)",
          animation: "blob-animation 15s infinite ease-in-out",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          right: "-80px",
          width: "400px",
          height: "400px",
          background:
            mode === "dark"
              ? "rgba(74, 102, 180, 0.1)"
              : "rgba(74, 102, 180, 0.15)",
          borderRadius: "50%",
          filter: "blur(70px)",
          animation: "blob-animation 18s infinite ease-in-out reverse",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "30%",
          right: "10%",
          width: "200px",
          height: "200px",
          background:
            mode === "dark"
              ? "rgba(102, 204, 179, 0.1)"
              : "rgba(102, 204, 179, 0.15)",
          borderRadius: "50%",
          filter: "blur(50px)",
          animation: "blob-animation 12s infinite ease-in-out",
          zIndex: 0,
        }}
      />

      {/* Keyframes for animation */}
      <style>
        {`
          @keyframes blob-animation {
            0% {
              transform: translate(0px, 0px) scale(1);
            }
            33% {
              transform: translate(30px, -50px) scale(1.1);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.9);
            }
            100% {
              transform: translate(0px, 0px) scale(1);
            }
          }
        `}
      </style>

      <Header />
      <Container
        sx={{
          mt: 4,
          mb: 12,
          maxWidth: "1200px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Hero Section */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: mode === "dark" ? "#ffffff" : "#000000",
              fontSize: { xs: "2rem", md: "3rem" },
            }}
          >
            Contact Us
          </Typography>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: "bold",
              mb: 4,
              color: "#fd5658",
              fontSize: { xs: "1.2rem", md: "1.5rem" },
            }}
          >
            We'd Love to Hear From You
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "1.1rem",
              lineHeight: 1.6,
              maxWidth: "800px",
              mx: "auto",
              color: mode === "dark" ? "#cccccc" : "#333333",
            }}
          >
            Have questions, feedback, or need assistance? Our team is here to
            help. Reach out to us through any of the channels below or use the
            contact form to send us a message directly.
          </Typography>
        </Box>

        {/* Contact Information */}
        <Grid container spacing={4} sx={{ mb: 6 }} style={{ justifyContent: 'center' }}>
          {contactInfo.map((info, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: "12px",
                  boxShadow:
                    mode === "dark"
                      ? "0 4px 12px rgba(0,0,0,0.3)"
                      : "0 4px 12px rgba(0,0,0,0.1)",
                  backgroundColor: mode === "dark" ? "#1e1e1e" : "#ffffff",
                  textAlign: "center",
                  p: 4,
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#fd5658",
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  {info.icon}
                </Box>
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontWeight: "bold",
                    mb: 1,
                    color: mode === "dark" ? "#ffffff" : "#000000",
                  }}
                >
                  {info.title}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: "bold",
                    mb: 1,
                    color: mode === "dark" ? "#ffffff" : "#000000",
                  }}
                >
                  {info.content}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: mode === "dark" ? "#cccccc" : "#333333",
                  }}
                >
                  {info.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </div>
  );
};

export default ContactUsPage;
