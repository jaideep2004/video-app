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

const PrivacyPage = () => {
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
              ? 'rgba(102, 204, 179, 0.1)'
              : 'rgba(102, 204, 179, 0.15)',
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
            Privacy Policy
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
              Information Collection and Use
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              We collect several different types of information for various purposes to provide and improve our Service to you.
            </Typography>
            
            <Typography
              variant="h6"
              component="h4"
              sx={{
                fontWeight: 'bold',
                mb: 2,
                mt: 3,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Personal Data
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
            </Typography>
            
            <ul style={{ color: mode === 'dark' ? '#cccccc' : '#333333', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              <li>Email address</li>
              <li>First name and last name</li>
              <li>Phone number</li>
              <li>Address, State, Province, ZIP/Postal code, City</li>
              <li>Cookies and Usage Data</li>
            </ul>
            
            <Typography
              variant="h6"
              component="h4"
              sx={{
                fontWeight: 'bold',
                mb: 2,
                mt: 3,
                color: mode === 'dark' ? '#ffffff' : '#000000',
              }}
            >
              Usage Data
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              We may also collect information on how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your computer's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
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
              Use of Data
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              VideoMaxPlay uses the collected data for various purposes:
            </Typography>
            
            <ul style={{ color: mode === 'dark' ? '#cccccc' : '#333333', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              <li>To provide and maintain the Service</li>
              <li>To notify you about changes to our Service</li>
              <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
              <li>To provide customer care and support</li>
              <li>To provide analysis or valuable information so that we can improve the Service</li>
              <li>To monitor the usage of the Service</li>
              <li>To detect, prevent and address technical issues</li>
            </ul>
            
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
              Security of Data
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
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
              Service Providers
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              We may employ third party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, to perform Service-related services or to assist us in analyzing how our Service is used.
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
              Changes to This Privacy Policy
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. We will let you know via email and/or a prominent notice on our Service, prior to the change becoming effective and update the "effective date" at the top of this Privacy Policy.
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

export default PrivacyPage;