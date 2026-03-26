import { Link } from "react-router-dom";
import { Box, Button } from "@mui/material";

export default function Header() {
  const buttonStyles = {
    width: { xs: "100px", sm: "140px", md: "160px", lg: "180px" },
    height: { xs: "32px", sm: "40px", md: "45px" },
    fontSize: { xs: "12px", sm: "14px", md: "16px" },
    borderRadius: "30px",
    border: "none",
    borderBottom: "2px solid #252C37",
    color: "#252C37",
    boxShadow: 3,
    transition: "all 0.25s ease",
    "&:hover": {
      boxShadow: "0 4px 8px #102D5C",
      backgroundColor: "transparent",
      borderColor: "#181D28",
      color: "#181D28",
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 2,
        width: "100%",
        gap: { xs: 1, sm: 2, md: 3, lg: 6 },
      }}
    >
      <Button component={Link} to="/tv_shows" sx={buttonStyles}>
        TV SHOWS
      </Button>

      <Button component={Link} to="/top_rated" sx={buttonStyles}>
        TOP RATED
      </Button>

      <Button component={Link} to="/upcoming" sx={buttonStyles}>
        UPCOMING
      </Button>
    </Box>
  );
}
