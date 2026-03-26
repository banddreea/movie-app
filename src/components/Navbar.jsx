import { useState, useEffect } from "react";
import { genres } from "../utils/genres";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Button,
  Menu,
  MenuItem,
  Box,
  IconButton,
  Popover,
  TextField,
} from "@mui/material";
import logo from "../images/logo.png";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navbar({ searchValue, handleChange }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [genreMenuOpen, setGenreMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  const open = Boolean(popoverOpen || genreMenuOpen);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleGenreMenuOpen = (e) => {
    setAnchorEl(e.currentTarget);
    if (isMobile) {
      setPopoverOpen(true);
    } else {
      setGenreMenuOpen(true);
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleClose = () => {
    setPopoverOpen(false);
    setGenreMenuOpen(false);
    setMenuOpen(false);
    setAnchorEl(null);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="absolute" sx={{ backgroundColor: "#191E26" }}>
        <Toolbar>
          <Box
            component="img"
            src={logo}
            alt="Movie App Logo"
            sx={{
              height: 40,
              width: "auto",
              mr: { sm: 2, lg: 10 },
              display: { xs: "none", md: "flex" },
            }}
          />

          <Box sx={{ flexGrow: 1, display: { xs: "flex", sm: "none" } }}>
            <IconButton onClick={toggleMenu} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu
              open={menuOpen}
              onClose={handleClose}
              anchorOrigin={{ vertical: "top", horizontal: "left" }}
            >
              <MenuItem onClick={handleClose} component={Link} to="/">
                Home
              </MenuItem>
              <MenuItem
                onClick={handleClose}
                component={Link}
                to="/my_favorites"
              >
                My Favorites
              </MenuItem>
              <MenuItem onClick={handleGenreMenuOpen}>Genre</MenuItem>
            </Menu>
            <Popover
              sx={{ height: 300, padding: 1 }}
              anchorEl={anchorEl}
              open={popoverOpen}
              onClose={handleClose}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <Box
                sx={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)" }}
              >
                {genres.map((genre) => (
                  <Box key={genre.id} sx={{ width: "100%" }}>
                    <MenuItem
                      onClick={handleClose}
                      component={Link}
                      to={`/genre/${genre.name}`}
                    >
                      {genre.name}
                    </MenuItem>
                  </Box>
                ))}
              </Box>
            </Popover>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", sm: "flex" },
              justifyContent: "flex-start",
              gap: { xs: 0, md: 2, lg: 5 },
            }}
          >
            <Button
              variant="contained"
              sx={{ backgroundColor: "transparent" }}
              disableElevation
              component={Link}
              to="/"
            >
              Home
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "transparent" }}
              disableElevation
              component={Link}
              to="/my_favorites"
            >
              My Favorites
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "transparent" }}
              disableElevation
              onClick={handleGenreMenuOpen}
              aria-controls={open ? "genres-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
            >
              Genres
            </Button>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              flex: 1,
              py: "10px",
            }}
          >
            <TextField
              label="Search"
              variant="outlined"
              value={searchValue}
              onChange={(e) => handleChange(e.target.value)}
              sx={{
                width: { xs: "200px", md: "70%" },
                height: { xs: "40px", sm: "45px" },
                minWidth: "150px",
                backgroundColor: "#747373",
                borderRadius: 10,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 10,
                  height: "100%",
                  "& input": { color: "white" },
                  "&.Mui-focused fieldset": { borderColor: "#113165" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#184690" },
                "& .MuiInputLabel-root": {
                  lineHeight: "0.8",
                },
              }}
            />
          </Box>

          {!isMobile && (
            <Menu
              anchorEl={anchorEl}
              open={genreMenuOpen}
              onClose={handleClose}
            >
              <Box sx={{ display: "flex", flexWrap: "wrap", width: 400 }}>
                <Box sx={{ width: "50%" }}>
                  {genres.slice(0, 10).map((genre) => (
                    <MenuItem
                      key={genre.id}
                      onClick={handleClose}
                      component={Link}
                      to={`/genre/${genre.name}`}
                    >
                      {genre.name}
                    </MenuItem>
                  ))}
                </Box>
                <Box sx={{ width: "50%" }}>
                  {genres.slice(10).map((genre) => (
                    <MenuItem
                      key={genre.id}
                      onClick={handleClose}
                      component={Link}
                      to={`/genre/${genre.name}`}
                    >
                      {genre.name}
                    </MenuItem>
                  ))}
                </Box>
              </Box>
            </Menu>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
