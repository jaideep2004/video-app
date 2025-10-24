import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
  IconButton,
  InputAdornment,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Description as DescriptionIcon,
  AccessTime as AccessTimeIcon,
  Person as PersonIcon,
  Visibility as VisibilityIcon,
  PlayArrow as PlayArrowIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CalendarToday as CalendarTodayIcon,
  Add as AddIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import Header from './Header';
import { useAuth } from '../hooks/useAuth';
import { formatDuration, formatViews } from '../utils/timeFormatter';
import api from '../services/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState([]); // Changed to array for pill-based categories
  const [categoryInput, setCategoryInput] = useState(''); // New state for category input
  const [customUploadDate, setCustomUploadDate] = useState('');
  const [views, setViews] = useState('');
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [videos, setVideos] = useState([]);
  const [duration, setDuration] = useState(''); // New state for video duration
  
  // Edit dialog state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCategories, setEditCategories] = useState([]); // Changed to array
  const [editCategoryInput, setEditCategoryInput] = useState(''); // New state for edit category input
  const [editCustomUploadDate, setEditCustomUploadDate] = useState('');
  const [editViews, setEditViews] = useState('');
  
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (activeTab === 1) {
      fetchAllVideos();
    }
  }, [activeTab]);

  const fetchAllVideos = async () => {
    try {
      const response = await api.get('/videos');
      setVideos(response.data);
    } catch (err) {
      console.error('Error fetching videos:', err);
      enqueueSnackbar('Error fetching videos', { variant: 'error' });
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      
      // Don't generate thumbnail preview from video file anymore
      // The thumbnail preview will be handled separately
    }
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailFile(file);
      
      // Generate thumbnail preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setThumbnailPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Function to add category
  const addCategory = (category) => {
    if (category.trim() && !categories.includes(category.trim())) {
      setCategories([...categories, category.trim()]);
      setCategoryInput('');
    }
  };

  // Function to remove category
  const removeCategory = (categoryToRemove) => {
    setCategories(categories.filter(category => category !== categoryToRemove));
  };

  // Function to handle category input key press
  const handleCategoryKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCategory(categoryInput);
    }
  };

  // Function to add category in edit dialog
  const addEditCategory = (category) => {
    if (category.trim() && !editCategories.includes(category.trim())) {
      setEditCategories([...editCategories, category.trim()]);
      setEditCategoryInput('');
    }
  };

  // Function to remove category in edit dialog
  const removeEditCategory = (categoryToRemove) => {
    setEditCategories(editCategories.filter(category => category !== categoryToRemove));
  };

  // Function to handle edit category input key press
  const handleEditCategoryKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addEditCategory(editCategoryInput);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!videoFile) {
      enqueueSnackbar('Please select a video file', { variant: 'error' });
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append('video', videoFile);
    if (title) {
      formData.append('title', title);
    }
    if (description) {
      formData.append('description', description);
    }
    // Send categories as comma-separated string for backward compatibility
    if (categories.length > 0) {
      formData.append('category', categories.join(', '));
    }
    if (customUploadDate) {
      formData.append('customUploadDate', customUploadDate);
    }
    if (views) {
      formData.append('views', views);
    }
    if (thumbnailFile) {
      formData.append('thumbnail', thumbnailFile);
    }

    try {
      const token = localStorage.getItem('token');
      const response = await api.post('/videos/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Set the auto-fetched metadata from the response
      if (response.data.video) {
        setTitle(response.data.video.title);
        setDuration(response.data.video.duration);
      }
      
      enqueueSnackbar('Video uploaded successfully!', { variant: 'success' });
      setDescription('');
      setCategories([]);
      setCustomUploadDate('');
      setViews('');
      setThumbnailFile(null);
      setVideoFile(null);
      // Don't reset thumbnailPreview so it stays visible
      document.getElementById('video-upload').value = '';
      if (document.getElementById('thumbnail-upload-secondary')) {
        document.getElementById('thumbnail-upload-secondary').value = '';
      }
      
      // Refresh videos list
      if (activeTab === 1) {
        fetchAllVideos();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Error uploading video';
      enqueueSnackbar(errorMessage, { variant: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await api.delete(`/videos/${videoId}`);
        enqueueSnackbar('Video deleted successfully!', { variant: 'success' });
        fetchAllVideos();
      } catch (err) {
        const errorMessage = err.response?.data?.message || 'Error deleting video';
        enqueueSnackbar(errorMessage, { variant: 'error' });
      }
    }
  };

  // Open edit dialog with video data
  const handleEditVideo = (video) => {
    setEditingVideo(video);
    setEditTitle(video.title);
    setEditDescription(video.description || '');
    setEditCategories(video.category ? video.category.split(', ').map(cat => cat.trim()) : []);
    setEditCustomUploadDate(video.customUploadDate ? new Date(video.customUploadDate).toISOString().slice(0, 16) : '');
    setEditViews(video.views || '');
    setEditDialogOpen(true);
  };

  // Close edit dialog
  const handleCloseEditDialog = () => {
    setEditDialogOpen(false);
    setEditingVideo(null);
  };

  // Save edited video
  const handleSaveEdit = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await api.put(`/videos/${editingVideo._id}`, {
        title: editTitle,
        description: editDescription,
        category: editCategories.join(', '), // Send as comma-separated string
        customUploadDate: editCustomUploadDate,
        views: editViews
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      enqueueSnackbar('Video updated successfully!', { variant: 'success' });
      handleCloseEditDialog();
      fetchAllVideos(); // Refresh the video list
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Error updating video';
      enqueueSnackbar(errorMessage, { variant: 'error' });
    }
  };

  const formatUploadDate = (date) => {
    const now = new Date();
    const uploadDate = new Date(date);
    const diffTime = Math.abs(now - uploadDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', minWidth: '100vw' }}>
      <Header />
      <Container sx={{ mt: 4, mb: 4 }} style={{maxWidth: '1400px'}}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'black' }}>
            Admin Dashboard
          </Typography>
          <Button 
            variant="contained"
            onClick={handleLogout}
            sx={{ 
              backgroundColor: '#fd5658',
              color: '#ffffff',
              '&:hover': {
                backgroundColor: '#e04d4f',
              }
            }}
          >
            Logout
          </Button>
        </Box>
        
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ mb: 3 }}
        >
          <Tab label="Upload Video" />
          <Tab label="Manage Videos" />
        </Tabs>
        
        {activeTab === 0 && (
          <Grid container spacing={3} style={{flexWrap: 'nowrap'}}>
            {/* Preview Panel */}
            <Grid item xs={12} md={4} style={{ flex: '0.35' }}>
              <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
                    Video Preview
                  </Typography>
                  
                  <Box 
                    sx={{ 
                      width: '100%', 
                      height: '200px', 
                      backgroundColor: '#f0f0f0',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    onClick={() => document.getElementById('thumbnail-upload-secondary')?.click()}
                  >
                    {thumbnailPreview ? (
                      <img 
                        src={thumbnailPreview} 
                        alt="Thumbnail preview" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <Box sx={{ textAlign: 'center', color: '#999' }}>
                        <PlayArrowIcon sx={{ fontSize: 48, mb: 1 }} />
                        <Typography>No thumbnail selected</Typography>
                        <Typography variant="body2">Click to upload</Typography>
                      </Box>
                    )}
                    <input
                      accept="image/*"
                      id="thumbnail-upload-secondary"
                      type="file"
                      onChange={handleThumbnailChange}
                      style={{ display: 'none' }}
                    />
                  </Box>
                  
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {title || 'Video Title'}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <PersonIcon sx={{ fontSize: '16px', mr: 1, color: '#666' }} />
                    <Typography variant="body2" color="text.secondary">
                      {user?.username || 'Uploader'}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <VisibilityIcon sx={{ fontSize: '16px', mr: 1, color: '#666' }} />
                    <Typography variant="body2" color="text.secondary">
                      {views || 0} views
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTimeIcon sx={{ fontSize: '16px', mr: 1, color: '#666' }} />
                    <Typography variant="body2" color="text.secondary">
                      {duration ? formatDuration(duration) : '0:00'} duration
                    </Typography>
                  </Box>
                  
                  {description && (
                    <Typography variant="body2" color="text.secondary" sx={{ 
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {description}
                    </Typography>
                  )}
                </CardContent>
              </Card>
              
              {/* Stats Card */}
              <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
                    Upload Guidelines
                  </Typography>
                  
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        backgroundColor: '#4caf50', 
                        mr: 1 
                      }} />
                      Max file size: 100MB
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        backgroundColor: '#4caf50', 
                        mr: 1 
                      }} />
                      Supported formats: MP4, MOV, AVI
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        backgroundColor: '#4caf50', 
                        mr: 1 
                      }} />
                      Auto thumbnail generation
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        backgroundColor: '#4caf50', 
                        mr: 1 
                      }} />
                      Metadata extraction
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            {/* Upload Form */}
            <Grid item xs={12} md={8} style={{ flex: '1' }}>
              <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
                    Upload New Video
                  </Typography>
                  
                      <Box sx={{ mt: 2, mb: 2 }}>
                      <input
                        accept="video/*"
                        id="video-upload"
                        type="file"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                      />
                      <label htmlFor="video-upload">
                        <Button
                          variant="outlined"
                          component="span"
                          startIcon={<CloudUploadIcon />}
                          fullWidth
                          sx={{ 
                            py: 2,
                            borderColor: '#3f51b5',
                            color: '#3f51b5',
                            '&:hover': {
                              borderColor: '#303f9f',
                              backgroundColor: 'rgba(63, 81, 181, 0.04)'
                            }
                          }}
                        >
                          {videoFile ? videoFile.name : 'Select Video File'}
                        </Button>
                      </label>
                    </Box>
                    
                  <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                      fullWidth
                      label="Video Title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DescriptionIcon />
                          </InputAdornment>
                        ),
                      }}
                    />
                    
                    <TextField
                      fullWidth
                      label="Video Description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      multiline
                      rows={3}
                    />
                    
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="subtitle1" gutterBottom>
                        Categories
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                        {categories.map((cat, index) => (
                          <Chip
                            key={index}
                            label={cat}
                            onDelete={() => removeCategory(cat)}
                            deleteIcon={<CancelIcon />}
                            sx={{ 
                              backgroundColor: '#fd5658',
                              color: 'white',
                              '& .MuiChip-deleteIcon': {
                                color: 'white'
                              }
                            }}
                          />
                        ))}
                      </Box>
                      <TextField
                        fullWidth
                        value={categoryInput}
                        onChange={(e) => setCategoryInput(e.target.value)}
                        onKeyPress={handleCategoryKeyPress}
                        placeholder="Type a category and press Enter"
                        variant="outlined"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <AddIcon />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>
                    
                    <TextField
                      fullWidth
                      label="Custom Upload Date"
                      type="datetime-local"
                      value={customUploadDate}
                      onChange={(e) => setCustomUploadDate(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputLabelProps={{
                        shrink: true,
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <CalendarTodayIcon />
                          </InputAdornment>
                        ),
                      }}
                    />
                    
                    <TextField
                      fullWidth
                      label="View Count"
                      type="number"
                      value={views}
                      onChange={(e) => setViews(e.target.value)}
                      margin="normal"
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <VisibilityIcon />
                          </InputAdornment>
                        ),
                      }}
                    />
                    
                    <Box sx={{ mt: 2, mb: 2 }}>
                      <input
                        accept="image/*"
                        id="thumbnail-upload"
                        type="file"
                        onChange={handleThumbnailChange}
                        style={{ display: 'none' }}
                      />
                      <label htmlFor="thumbnail-upload">
                        <Button
                          variant="outlined"
                          component="span"
                          startIcon={<CloudUploadIcon />}
                          fullWidth
                          sx={{ 
                            py: 2,
                            borderColor: '#3f51b5',
                            color: '#3f51b5',
                            '&:hover': {
                              borderColor: '#303f9f',
                              backgroundColor: 'rgba(63, 81, 181, 0.04)'
                            }
                          }}
                        >
                          {thumbnailFile ? thumbnailFile.name : 'Upload Thumbnail (Optional)'}
                        </Button>
                      </label>
                    </Box>
                    
                
                    
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      disabled={uploading}
                      sx={{ 
                        py: 1.5,
                        mt: 2,
                        fontWeight: 'bold',
                        borderRadius: '8px',
                        backgroundColor: '#fd5658',
                        color: 'white',
                        '&:hover': {
                          backgroundColor: '#e04d4f',
                        },
                        boxShadow: '0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08)'
                      }}
                    >
                      {uploading ? 'Uploading...' : 'Upload Video'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
        
        {activeTab === 1 && (
          <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
                Manage Videos
              </Typography>
              
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Thumbnail</TableCell>
                      <TableCell>Title</TableCell>
                      <TableCell>Uploader</TableCell>
                      <TableCell>Views</TableCell>
                      <TableCell>Duration</TableCell>
                      <TableCell>Upload Date</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {videos.map((video) => (
                      <TableRow key={video._id}>
                        <TableCell>
                          <img 
                            src={video.thumbnailUrl.startsWith('http') ? video.thumbnailUrl : `http://localhost:5000${video.thumbnailUrl}`} 
                            alt={video.title} 
                            style={{ width: 80, height: 45, objectFit: 'cover', borderRadius: 4 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {video.title}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {video.uploadedBy}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={<VisibilityIcon />}
                            label={formatViews(video.views)}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={formatDuration(video.duration)}
                            size="small"
                            color="primary"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {formatUploadDate(video.customUploadDate || video.uploadedAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <IconButton 
                            size="small" 
                            color="primary"
                            onClick={() => handleEditVideo(video)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton 
                            size="small" 
                            color="error"
                            onClick={() => handleDeleteVideo(video._id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        )}
      </Container>
      
      {/* Edit Video Dialog */}
      <Dialog open={editDialogOpen} onClose={handleCloseEditDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Video</DialogTitle>
        <DialogContent>
          {editingVideo && (
            <Box sx={{ pt: 1 }}>
              <TextField
                fullWidth
                label="Video Title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                margin="normal"
                variant="outlined"
              />
              
              <TextField
                fullWidth
                label="Video Description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                margin="normal"
                variant="outlined"
                multiline
                rows={3}
              />
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Categories
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                  {editCategories.map((cat, index) => (
                    <Chip
                      key={index}
                      label={cat}
                      onDelete={() => removeEditCategory(cat)}
                      deleteIcon={<CancelIcon />}
                      sx={{ 
                        backgroundColor: '#fd5658',
                        color: 'white',
                        '& .MuiChip-deleteIcon': {
                          color: 'white'
                        }
                      }}
                    />
                  ))}
                </Box>
                <TextField
                  fullWidth
                  value={editCategoryInput}
                  onChange={(e) => setEditCategoryInput(e.target.value)}
                  onKeyPress={handleEditCategoryKeyPress}
                  placeholder="Type a category and press Enter"
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AddIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
              
              <TextField
                fullWidth
                label="Custom Upload Date"
                type="datetime-local"
                value={editCustomUploadDate}
                onChange={(e) => setEditCustomUploadDate(e.target.value)}
                margin="normal"
                variant="outlined"
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarTodayIcon />
                    </InputAdornment>
                  ),
                }}
              />
              
              <TextField
                fullWidth
                label="View Count"
                type="number"
                value={editViews}
                onChange={(e) => setEditViews(e.target.value)}
                margin="normal"
                variant="outlined"
              />
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>Thumbnail Preview:</Typography>
                <img 
                  src={editingVideo.thumbnailUrl.startsWith('http') ? editingVideo.thumbnailUrl : `http://localhost:5000${editingVideo.thumbnailUrl}`} 
                  alt={editingVideo.title} 
                  style={{ width: '100%', maxWidth: 200, height: 'auto', borderRadius: 4 }}
                />
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialog} color="primary">
            Cancel
          </Button>
          <Button 
            onClick={handleSaveEdit} 
            variant="contained" 
            sx={{ 
              backgroundColor: '#fd5658',
              color: 'white',
              '&:hover': {
                backgroundColor: '#e04d4f',
              }
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;