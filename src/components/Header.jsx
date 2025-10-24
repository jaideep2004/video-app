import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Switch,
  FormControlLabel,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import {
  Search as SearchIcon,
  VideoLibrary as VideoLibraryIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
  Info as InfoIcon,
  ContactMail as ContactMailIcon,
  Description as DescriptionIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useTheme } from "../contexts/ThemeContext";

const Header = ({ onSearch }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, toggleTheme } = useTheme();

  // State for legal menu
  const [anchorEl, setAnchorEl] = React.useState(null);
  const legalMenuOpen = Boolean(anchorEl);
  
  // State for mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Extract search query from URL parameters
  const urlParams = new URLSearchParams(location.search);
  const initialSearchQuery = urlParams.get("q") || "";
  const [searchQuery, setSearchQuery] = React.useState(initialSearchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // If we're already on the home page, use the onSearch callback
      if (location.pathname === "/" && onSearch) {
        onSearch(searchQuery);
      } else {
        // Navigate to home page with search query
        navigate(`/?q=${encodeURIComponent(searchQuery)}`);
      }
    } else if (location.pathname !== "/") {
      // If search is empty and we're not on home page, go to home
      navigate("/");
    } else if (onSearch) {
      // If search is empty and we're on home page, show all videos
      onSearch("");
    }
  };

  const handleLegalMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLegalMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLegalNavigation = (path) => {
    handleLegalMenuClose();
    navigate(path);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleNavigation = (path) => {
    closeMobileMenu();
    navigate(path);
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: mode === "dark" ? "#121212" : "white",
        color: mode === "dark" ? "#ffffff" : "#ffffff",
        boxShadow: "none",
        borderBottom:
          mode === "dark" ? "1px solid #333333" : "1px solid #eeeeee",
      }}
    >
      {/* Desktop View */}
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", flex: "1" }}>
            <a href="/">
              <img src="/images/video-logo.png" style={{ width: "100px" }} />
            </a>
          </Box>

          <Box sx={{ flex: "1.5", mx: 2 }}>
            <form onSubmit={handleSearch}>
              <TextField
                size="small"
                variant="outlined"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        type="submit"
                        size="small"
                        sx={{
                          color: mode === "dark" ? "#ffffff" : "#000000",
                        }}
                      >
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  backgroundColor: mode === "dark" ? "#333333" : "white",
                  color: mode === "dark" ? "white" : "black",
                  width: "100%",
                  border: "none",
                  outline: "none",
                  borderRadius: "15px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "15px",
                    "& fieldset": {
                      borderColor: mode === "dark" ? "#555555" : "#cccccc",
                    },
                    "&:hover fieldset": {
                      borderColor: mode === "dark" ? "#777777" : "#999999",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#fd5658",
                    },
                  },
                  "& input": {
                    color: mode === "dark" ? "#ffffff" : "#000000",
                    borderRadius: "15px",
                  },
                  "& input::placeholder": {
                    color: mode === "dark" ? "#aaaaaa" : "#666666",
                  },
                }}
              />
            </form>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", flex: "1" }}>
            <Button
              color="inherit"
              startIcon={<InfoIcon />}
              onClick={() => navigate("/about-us")}
              sx={{
                mr: 2,
                color: mode === "dark" ? "white" : "black",
              }}
            >
              About
            </Button>

            <Button
              color="inherit"
              startIcon={<ContactMailIcon />}
              onClick={() => navigate("/contact-us")}
              sx={{
                mr: 2,
                color: mode === "dark" ? "white" : "black",
              }}
            >
              Contact
            </Button>

            <Button
              color="inherit"
              startIcon={<DescriptionIcon />}
              onClick={handleLegalMenuOpen}
              sx={{
                mr: 2,
                color: mode === "dark" ? "white" : "black",
              }}
            >
              Legal
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={legalMenuOpen}
              onClose={handleLegalMenuClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
              sx={{
                mt: 1,
              }}
            >
              <MenuItem onClick={() => handleLegalNavigation("/terms")}>
                Terms & Conditions
              </MenuItem>
              <MenuItem onClick={() => handleLegalNavigation("/privacy")}>
                Privacy Policy
              </MenuItem>
              <MenuItem onClick={() => handleLegalNavigation("/disclaimer")}>
                Disclaimer
              </MenuItem>
            </Menu>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: mode === "dark" ? "#333333" : "#f0f0f0",
                borderRadius: 3,
                padding: "4px 8px",
                mr: 2,
                cursor: "pointer",
              }}
              onClick={toggleTheme}
            >
              <Brightness4Icon
                sx={{
                  color: mode === "dark" ? "#bbbbbb" : "#ff9800",
                  fontSize: "20px",
                }}
              />
              <Switch
                checked={mode === "dark"}
                onChange={toggleTheme}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#fd5658",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#fd5658",
                  },
                  "& .MuiSwitch-track": {
                    backgroundColor: mode === "dark" ? "#555555" : "#cccccc",
                  },
                  "& .MuiSwitch-thumb": {
                    color: mode === "dark" ? "#ffffff" : "#000000",
                  },
                }}
              />
              <Brightness7Icon
                sx={{
                  color: mode === "dark" ? "#ffeb3b" : "#999999",
                  fontSize: "20px",
                }}
              />
            </Box>

            {/* <Button
              color="inherit"
              startIcon={<AdminPanelSettingsIcon />}
              onClick={() => navigate("/admin")}
              sx={{
                backgroundColor: "#fd5658",
                color: "#ffffff",
                "&:hover": {
                  backgroundColor: "#e04d4f",
                },
              }}
            >
              Admin
            </Button> */}
          </Box>
        </Toolbar>
      </Box>

      {/* Mobile View */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <a href="/">
              <img src="/images/video-logo.png" style={{ width: "80px" }} />
            </a>
          </Box>

          {/* Search Bar */}
          <Box sx={{ flex: 1, mx: 1 }}>
            <form onSubmit={handleSearch}>
              <TextField
                size="small"
                variant="outlined"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        type="submit"
                        size="small"
                        sx={{
                          color: mode === "dark" ? "#ffffff" : "#000000",
                        }}
                      >
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  backgroundColor: mode === "dark" ? "#333333" : "white",
                  color: mode === "dark" ? "white" : "black",
                  width: "100%",
                  border: "none",
                  outline: "none",
                  borderRadius: "15px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "15px",
                    "& fieldset": {
                      borderColor: mode === "dark" ? "#555555" : "#cccccc",
                    },
                    "&:hover fieldset": {
                      borderColor: mode === "dark" ? "#777777" : "#999999",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#fd5658",
                    },
                  },
                  "& input": {
                    color: mode === "dark" ? "#ffffff" : "#000000",
                    borderRadius: "15px",
                    fontSize: "0.875rem",
                    padding: "8px 6px",
                  },
                  "& input::placeholder": {
                    color: mode === "dark" ? "#aaaaaa" : "#666666",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </form>
          </Box>

          {/* Hamburger Menu */}
          <IconButton
            edge="end"
            color="inherit"
            aria-label="menu"
            onClick={toggleMobileMenu}
            sx={{ 
              color: mode === "dark" ? "white" : "black",
              padding: "8px"
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Box>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: mode === "dark" ? "#121212" : "white",
            color: mode === "dark" ? "white" : "black",
            width: "280px",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            borderBottom: mode === "dark" ? "1px solid #333333" : "1px solid #eeeeee",
          }}
        >
          <Typography variant="h6">Menu</Typography>
          <IconButton
            onClick={toggleMobileMenu}
            sx={{ color: mode === "dark" ? "white" : "black" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          <ListItem button onClick={() => handleNavigation("/")}>
            <ListItemIcon>
              <HomeIcon sx={{ color: mode === "dark" ? "white" : "black" }} />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItem>
          <ListItem button onClick={() => handleNavigation("/about-us")}>
            <ListItemIcon>
              <InfoIcon sx={{ color: mode === "dark" ? "white" : "black" }} />
            </ListItemIcon>
            <ListItemText primary="About" />
          </ListItem>
          <ListItem button onClick={() => handleNavigation("/contact-us")}>
            <ListItemIcon>
              <ContactMailIcon sx={{ color: mode === "dark" ? "white" : "black" }} />
            </ListItemIcon>
            <ListItemText primary="Contact" />
          </ListItem>
          
          <Divider sx={{ my: 1, backgroundColor: mode === "dark" ? "#333333" : "#eeeeee" }} />
          
          <ListItem button onClick={() => handleNavigation("/terms")}>
            <ListItemIcon>
              <DescriptionIcon sx={{ color: mode === "dark" ? "white" : "black" }} />
            </ListItemIcon>
            <ListItemText primary="Terms & Conditions" />
          </ListItem>
          <ListItem button onClick={() => handleNavigation("/privacy")}>
            <ListItemIcon>
              <DescriptionIcon sx={{ color: mode === "dark" ? "white" : "black" }} />
            </ListItemIcon>
            <ListItemText primary="Privacy Policy" />
          </ListItem>
          <ListItem button onClick={() => handleNavigation("/disclaimer")}>
            <ListItemIcon>
              <DescriptionIcon sx={{ color: mode === "dark" ? "white" : "black" }} />
            </ListItemIcon>
            <ListItemText primary="Disclaimer" />
          </ListItem>
          
          <Divider sx={{ my: 1, backgroundColor: mode === "dark" ? "#333333" : "#eeeeee" }} />
          
          <ListItem>
            <ListItemIcon>
              {mode === "dark" ? (
                <Brightness7Icon sx={{ color: "#ffeb3b" }} />
              ) : (
                <Brightness4Icon sx={{ color: "#ff9800" }} />
              )}
            </ListItemIcon>
            <ListItemText primary="Dark Mode" />
            <Switch
              checked={mode === "dark"}
              onChange={toggleTheme}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: "#fd5658",
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: "#fd5658",
                },
                "& .MuiSwitch-track": {
                  backgroundColor: mode === "dark" ? "#555555" : "#cccccc",
                },
                "& .MuiSwitch-thumb": {
                  color: mode === "dark" ? "#ffffff" : "#000000",
                },
              }}
            />
          </ListItem>
        </List>
      </Drawer>
    </AppBar>
  );
};

export default Header;