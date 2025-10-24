import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import {
  MusicNote as MusicNoteIcon,
  People as PeopleIcon,
  Speed as SpeedIcon,
  Recommend as RecommendIcon,
} from '@mui/icons-material';
import Header from './Header';
import Footer from './Footer';
import { useTheme } from '../contexts/ThemeContext';

const AboutUsPage = () => {
  const navigate = useNavigate();
  const { mode } = useTheme();

  const features = [
    {
      icon: <MusicNoteIcon />,
      title: 'Quality Assured',
      description: 'Every track is carefully curated for the highest quality standards',
    },
    {
      icon: <PeopleIcon />,
      title: 'Community Driven',
      description: 'Connect with creators and fellow listeners in our vibrant community',
    },
    {
      icon: <SpeedIcon />,
      title: 'Lightning Fast',
      description: 'Optimized streaming technology for buffer-free listening experience',
    },
    {
      icon: <RecommendIcon />,
      title: 'Personalized',
      description: 'Tailored recommendations based on your preferences and listening history',
    },
  ];

  return (
    <div
      style={{
        backgroundColor: mode === 'dark' ? '#121212' : '#f9f9f9',
        minHeight: '100vh',
        minWidth: '100vw',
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
      <Container sx={{ mt: 4, mb: 4, maxWidth: '1200px' }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 2,
              color: mode === 'dark' ? '#ffffff' : '#000000',
              fontSize: { xs: '2rem', md: '3rem' },
            }}
          >
            About VideoMaxPlay
          </Typography>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 'bold',
              mb: 4,
              color: '#fd5658',
              fontSize: { xs: '1.2rem', md: '1.5rem' },
            }}
          >
            Your Ultimate Music Destination
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: '1.1rem',
              lineHeight: 1.6,
              maxWidth: '800px',
              mx: 'auto',
              color: mode === 'dark' ? '#cccccc' : '#333333',
            }}
          >
            Welcome to VideoMaxPlay, where high-quality, engaging, and diverse music content meets seamless user experience. 
            We're more than just a platform – we're your gateway to endless entertainment, education, and inspiration.
          </Typography>
        </Box>

        {/* Premium Content Section */}
        <Grid container spacing={4} sx={{ mb: 6 }} style={{ flexWrap: 'nowrap' }}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                borderRadius: '12px',
                boxShadow: mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.1)',
                backgroundColor: mode === 'dark' ? '#1e1e1e' : '#ffffff',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 'bold',
                    mb: 2,
                    color: mode === 'dark' ? '#ffffff' : '#000000',
                  }}
                >
                  Premium Content
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.6,
                    color: mode === 'dark' ? '#cccccc' : '#333333',
                  }}
                >
                  Experience high-quality music content across diverse categories. From entertainment to education, 
                  we curate content that captivates and enriches your listening experience.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                borderRadius: '12px',
                boxShadow: mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.1)',
                backgroundColor: mode === 'dark' ? '#1e1e1e' : '#ffffff',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 'bold',
                    mb: 2,
                    color: mode === 'dark' ? '#ffffff' : '#000000',
                  }}
                >
                  Seamless Experience
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.6,
                    color: mode === 'dark' ? '#cccccc' : '#333333',
                  }}
                >
                  Enjoy a smooth, intuitive platform designed for optimal listening. Our user-friendly interface 
                  ensures you spend more time enjoying music and less time searching.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Our Mission Section */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 'bold',
              mb: 3,
              textAlign: 'center',
              color: mode === 'dark' ? '#ffffff' : '#000000',
            }}
          >
            Our Mission
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: '1.1rem',
              lineHeight: 1.6,
              maxWidth: '800px',
              mx: 'auto',
              mb: 4,
              color: mode === 'dark' ? '#cccccc' : '#333333',
            }}
          >
            At VideoMaxPlay, we believe in the power of storytelling through music. Our mission is to connect people 
            with compelling content that informs, entertains, and inspires. We strive to create a platform where 
            creators and audiences come together to share experiences, knowledge, and creativity.
          </Typography>
        </Box>

        {/* Features Section */}
        <Box sx={{ mb: 6 }}>
          <Grid container spacing={3} style={{justifyContent: 'center', alignItems: 'center'}}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index} style={{maxWidth: '450px'}}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: '12px',
                    boxShadow: mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.1)',
                    backgroundColor: mode === 'dark' ? '#1e1e1e' : '#ffffff',
                    textAlign: 'center',
                    p: 3,
                  }}
                >
                  <Box
                    sx={{
                      backgroundColor: '#fd5658',
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      fontWeight: 'bold',
                      mb: 1,
                      color: mode === 'dark' ? '#ffffff' : '#000000',
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: mode === 'dark' ? '#cccccc' : '#333333',
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box
          sx={{
            textAlign: 'center',
            py: 6,
            borderRadius: '12px',
            backgroundColor: mode === 'dark' ? '#1e1e1e' : '#ffffff',
            boxShadow: mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.1)',
            mb: 4,
          }}
        >
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 'bold',
              mb: 2,
              color: mode === 'dark' ? '#ffffff' : '#000000',
            }}
          >
            Ready to Explore?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontSize: '1.1rem',
              color: mode === 'dark' ? '#cccccc' : '#333333',
            }}
          >
            Join millions of listeners discovering amazing music every day. Your next favorite track is just a click away.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/')}
            sx={{
              backgroundColor: '#fd5658',
              color: '#ffffff',
              fontWeight: 'bold',
              py: 1.5,
              px: 4,
              fontSize: '1rem',
              '&:hover': {
                backgroundColor: '#e04d4f',
              },
            }}
          >
            Start Listening Now
          </Button>
        </Box>
      </Container>
      <Footer />
    </div>
  );
};

export default AboutUsPage;