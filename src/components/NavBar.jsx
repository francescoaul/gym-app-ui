import * as React from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

export default function NavBar() {
  const [value, setValue] = React.useState(0);
  const navigate = useNavigate();

  const handleChange = (_, newValue) => {
    setValue(newValue);

    // 👇 route switching logic
    switch (newValue) {
      case 0:
        navigate("/"); // Home
        break;
      case 1:
        navigate("/search"); // Search & Filter page
        break;
      case 2:
        navigate("/likes"); // placeholder route
        break;
      case 3:
        navigate("/profile"); // placeholder route
        break;
      default:
        break;
    }
  };

  return (
    <Box
      sx={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: (t) => t.zIndex.appBar + 1,
        px: 2,
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 480,
          mx: "auto",
          borderRadius: "16px 16px 0 0",
          overflow: "hidden",
          bgcolor: "rgb(23,23,23)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 -8px 24px rgba(0,0,0,0.35)",
          backdropFilter: "saturate(140%) blur(8px)",
        }}
      >
        <BottomNavigation
          showLabels
          value={value}
          onChange={handleChange}
          sx={{
            bgcolor: "transparent",
            "& .MuiBottomNavigationAction-root": {
              color: "rgba(255,255,255,0.9)", // inactive color
              minWidth: 0,
              paddingY: 1,
            },
            "& .Mui-selected, .Mui-selected .MuiSvgIcon-root": {
              color: "rgb(121, 215, 255) !important", // active color
            },
          }}
        >
          <BottomNavigationAction label="Home" icon={<HomeOutlinedIcon />} />
          <BottomNavigationAction label="Search" icon={<SearchOutlinedIcon />} />
          <BottomNavigationAction label="Like" icon={<FavoriteBorderOutlinedIcon />} />
          <BottomNavigationAction label="Profile" icon={<PersonOutlineOutlinedIcon />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
