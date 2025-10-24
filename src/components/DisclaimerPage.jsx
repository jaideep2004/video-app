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

const DisclaimerPage = () => {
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
          bottom: '10%',
          right: '10%',
          width: '200px',
          height: '200px',
          background:
            mode === 'dark'
              ? 'rgba(74, 102, 180, 0.1)'
              : 'rgba(74, 102, 180, 0.15)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          animation: 'blob-animation 12s infinite ease-in-out',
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
            Disclaimer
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
              General Disclaimer
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              The information provided by VideoMaxPlay ("we," "us," or "our") on the VideoMaxPlay platform (the "Service") is for general informational purposes only. All information on the Service is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Service.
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
              Professional Disclaimer
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              The Service cannot and does not contain music advice. The music information is provided on the Service is for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of music advice.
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
              External Links Disclaimer
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              The Service may contain (or you may be sent through the Service) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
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
              Errors and Omissions Disclaimer
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              While we have made every attempt to ensure that the information contained in this service has been obtained from reliable sources, VideoMaxPlay is not responsible for any errors or omissions or for the results obtained from the use of this information. All information in this service is provided "as is", with no guarantee of completeness, accuracy, timeliness or of the results obtained from the use of this information, and without warranty of any kind, express or implied.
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
              "Use at Your Own Risk" Disclaimer
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              All information in the Service is provided "as is", with no guarantee of completeness, accuracy, timeliness or of the results obtained from the use of this information, and without warranty of any kind, express or implied, including, but not limited to warranties of performance, merchantability, and fitness for a particular purpose.
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              VideoMaxPlay will not be liable to You or anyone else for any decision made or action taken in reliance on the information given by the Service or for any consequential, special, or similar damages, even if advised of the possibility of such damages.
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
              Contact Us
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                mb: 3,
                color: mode === 'dark' ? '#cccccc' : '#333333',
              }}
            >
              If you have any questions about this Disclaimer, please contact us at support@videomaxplay.com.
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

export default DisclaimerPage;