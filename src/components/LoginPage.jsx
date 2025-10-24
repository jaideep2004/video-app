import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Grid,
  keyframes
} from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { useTheme } from '../contexts/ThemeContext';
import Header from './Header';
import Footer from './Footer';

// Define keyframe animations
const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { mode } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', {
        username,
        password
      });
      
      const { token, user } = response.data;
      login(token, user);
      
      // Redirect to admin dashboard
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Error logging in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Header />
    <div style={{ 
      backgroundColor: mode === 'dark' ? '#121212' : '#f9f9f9', 
      
      minWidth: '100vw',
      display: 'flex',
      // alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper 
          elevation={6}
          sx={{ 
            borderRadius: 3,
            overflow: 'hidden',
            backgroundColor: mode === 'dark' ? '#1e1e1e' : '#ffffff',
            color: mode === 'dark' ? '#ffffff' : '#000000',
          }}
        >
          <Grid container style={{flexWrap: 'nowrap'}}>
            {/* Left Side - Animated Content */}
            <Grid 
              item 
              xs={12} 
              md={6} 
              sx={{ 
                backgroundColor: mode === 'dark' ? '#2c2c2c' : '#fd5658',
                color: '#ffffff',
                p: 6,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Animated Background Elements */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '-50px',
                  left: '-50px',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  animation: `${float} 6s ease-in-out infinite`
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: '-80px',
                  right: '-30px',
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  animation: `${float} 8s ease-in-out infinite 1s`
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: '40%',
                  left: '10%',
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  animation: `${float} 7s ease-in-out infinite 0.5s`
                }}
              />
              
              {/* Logo and Branding */}
              <Box
                component="img"
                src="/images/video-logo.png"
                alt="VideoMaxPlay"
                sx={{
                  width: '150px',
                  
                  mb: 4,
                  animation: `${pulse} 3s ease-in-out infinite`
                }}
              />
              
              <Typography 
                variant="h3" 
                align="center" 
                sx={{ 
                  fontWeight: 'bold',
                  mb: 2,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                VideoMaxPlay
              </Typography>
              
              <Typography 
                variant="h6" 
                align="center" 
                sx={{ 
                  mb: 3,
                  maxWidth: '80%',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                }}
              >
                Professional Video Management Platform
              </Typography>
              
              <Typography 
                variant="body1" 
                align="center" 
                sx={{ 
                  fontStyle: 'italic',
                  opacity: 0.9
                }}
              >
                "Manage your video content with ease and efficiency"
              </Typography>
            </Grid>
            
            {/* Right Side - Login Form */}
            <Grid 
              item 
              xs={12} 
              md={6}
              sx={{
                p: 6,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <Typography 
                variant="h4" 
                gutterBottom 
                align="center" 
                sx={{ 
                  color: mode === 'dark' ? '#ffffff' : '#000000', 
                  fontWeight: 'bold',
                  mb: 4
                }}
              >
                Admin Login
              </Typography>
              
              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  margin="normal"
                  required
                  sx={{
                    mb: 3,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: mode === 'dark' ? '#444444' : '#cccccc',
                      },
                      '&:hover fieldset': {
                        borderColor: '#fd5658',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#fd5658',
                      },
                      '& input': {
                        color: mode === 'dark' ? '#ffffff' : '#000000',
                      }
                    },
                    '& .MuiInputLabel-root': {
                      color: mode === 'dark' ? '#bbbbbb' : '#666666',
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#fd5658',
                    }
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  margin="normal"
                  required
                  sx={{
                    mb: 3,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: mode === 'dark' ? '#444444' : '#cccccc',
                      },
                      '&:hover fieldset': {
                        borderColor: '#fd5658',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#fd5658',
                      },
                      '& input': {
                        color: mode === 'dark' ? '#ffffff' : '#000000',
                      }
                    },
                    '& .MuiInputLabel-root': {
                      color: mode === 'dark' ? '#bbbbbb' : '#666666',
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#fd5658',
                    }
                  }}
                />
                
                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mb: 3, 
                      backgroundColor: mode === 'dark' ? '#331a1a' : '#ffebee', 
                      color: mode === 'dark' ? '#ffcccc' : '#c62828',
                      border: mode === 'dark' ? '1px solid #552222' : '1px solid #ffcdd2'
                    }}
                  >
                    {error}
                  </Alert>
                )}
                
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  sx={{ 
                    py: 1.5,
                    backgroundColor: '#fd5658',
                    color: '#ffffff',
                    '&:hover': {
                      backgroundColor: '#e04d4f',
                    },
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    textTransform: 'none',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(253, 86, 88, 0.3)'
                  }}
                >
                  {loading ? 'Logging in...' : 'Login to Dashboard'}
                </Button>
                
                <Box sx={{ mt: 4, textAlign: 'center' }}>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: mode === 'dark' ? '#aaaaaa' : '#666666'
                    }}
                  >
                    © {new Date().getFullYear()} VideoMaxPlay. All rights reserved.
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </div>
    <Footer/>
    </>
  );
};

export default LoginPage;