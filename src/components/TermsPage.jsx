import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
} from '@mui/material';
import Header from './Header';
import Footer from './Footer';
import { useTheme } from '../contexts/ThemeContext';

const TermsPage = () => {
  const navigate = useNavigate();
  const { mode } = useTheme();

  return (
    <div
      style={{
        backgroundColor: mode === 'dark' ? '#121212' : '#f9f9f9',
        minHeight: '100vh',
        minWidth: '100vw',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated Blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-50px',
          left: '-50px',
          width: '300px',
          height: '300px',
          background:
            mode === 'dark'
              ? 'rgba(253, 86, 88, 0.1)'
              : 'rgba(253, 86, 88, 0.15)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'blob-animation 15s infinite ease-in-out',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-100px',
          right: '-80px',
          width: '400px',
          height: '400px',
          background:
            mode === 'dark'
              ? 'rgba(74, 102, 180, 0.1)'
              : 'rgba(74, 102, 180, 0.15)',
          borderRadius: '50%',
          filter: 'blur(70px)',
          animation: 'blob-animation 18s infinite ease-in-out reverse',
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
          mb: 4,
          maxWidth: '1200px',
          position: 'relative',
          zIndex: 1,
        }}
      >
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
            Terms & Conditions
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
            VideoMaxPlay Platform
          </Typography>
        </Box>

        {/* Content Section */}
        <Card
          sx={{
            borderRadius: '12px',
            boxShadow: mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.1)',
            backgroundColor: mode === 'dark' ? '#1e1e1e' : '#ffffff',
            mb: 4,
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Acceptance of Terms
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              By accessing or using the VideoMaxPlay platform ("Service"), you agree to be bound by these Terms & Conditions ("Terms"). If you disagree with any part of these terms, you may not access the Service.
            </Typography>
            
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                mt: 4,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Account Registration
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              To access certain features of the Service, you may be required to register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.
            </Typography>
            
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                mt: 4,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Intellectual Property
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              The Service and its original content, features, and functionality are and will remain the exclusive property of VideoMaxPlay and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.
            </Typography>
            
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                mt: 4,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              User Content
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              You retain any intellectual property rights you hold in content you submit, post, or display on or through the Service. By submitting, posting, or displaying content on or through the Service, you grant VideoMaxPlay a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute such content.
            </Typography>
            
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                mt: 4,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Termination
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </Typography>
            
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                mt: 4,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Changes to Terms
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mt: 4,
                pt: 2,
                borderTop: `1px solid ${mode === 'dark' ? '#333333' : '#e0e0e0'}`,
                color: mode === 'dark' ? '#bbbbbb' : '#666666',
                fontStyle: 'italic',
              }}
            >
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </Typography>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </div>
  );
};

export default TermsPage;