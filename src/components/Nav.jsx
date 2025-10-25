// src/components/Nav.jsx
import * as React from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";

import GoalCard from "./GoalCard.jsx";
import AppTabs from "./Tabs.jsx";
import SearchBar from "./SearchBar.jsx";
import CarouselRatio from "./Carousel.jsx";
import Categories from "./Categories.jsx";

const popularItems = [
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438", title: "HIIT Cardio", description: "4.9 ★", focus: "center 45%" },
  { src: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1", title: "Leg Day", description: "4.2 ★", focus: "center 40%" },
  { src: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74", title: "Upper Body", description: "3.7 ★", focus: "center 50%" },
];

const quickItems = [
  { src: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74", title: "10-min Abs", description: "2.1M views", focus: "center 45%" },
  { src: "https://images.unsplash.com/photo-1546483875-ad9014c88eba", title: "7-min Stretch", description: "1.4M views", focus: "center 45%" },
  { src: "https://images.unsplash.com/photo-1518611012118-696072aa579a", title: "Tabata Blast", description: "3.2M views", focus: "center 40%" },
];

export default function Nav() {
  const navigate = useNavigate();
  const [homeQuery, setHomeQuery] = React.useState("");

  const hours = new Date().getHours();
  const greeting = hours < 12 ? "Good Morning," : hours < 18 ? "Good Afternoon," : "Good Evening,";

  const [anchorEl, setAnchorEl] = React.useState(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const menuId = "primary-search-account-menu";
  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      id={menuId}
      keepMounted
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
      <MenuItem onClick={handleMenuClose}>My account</MenuItem>
    </Menu>
  );

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: "black", minHeight: "100vh" }}>
      <AppBar
        position="absolute"
        elevation={0}
        sx={{ backgroundColor: "transparent", boxShadow: "none", color: "white" }}
      >
        {/* match the body’s horizontal padding + centered max width */}
        <Box sx={{ px: 2 }}>
          <Box sx={{ maxWidth: 480, mx: "auto" }}>
            <Toolbar
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                pt: "max(12px, env(safe-area-inset-top))",
                pb: 1.25,
                px: 0,
              }}
            >
              {/* LEFT — Avatar + Greeting */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <IconButton
                  edge="start"
                  color="inherit"
                  aria-label="account of current user"
                  aria-controls={menuId}
                  aria-haspopup="true"
                  onClick={handleProfileMenuOpen}
                  sx={{ p: 0 }}
                >
                  <Avatar
                    alt="Clara Smith"
                    src="https://i.pravatar.cc/300?img=12"
                    sx={{ width: 42, height: 42 }}
                  />
                </IconButton>

                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                    {greeting}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 400, fontSize: "0.95rem", color: "rgba(255,255,255,0.8)" }}
                  >
                    Clara Smith
                  </Typography>
                </Box>
              </Box>

              {/* RIGHT — Notifications */}
              <IconButton size="large" aria-label="show new notifications" color="inherit">
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Toolbar>
          </Box>
        </Box>
      </AppBar>

      {/* Spacer so content starts below the fixed header */}
      <Box
        sx={{
          height: (theme) =>
            `calc(${theme.mixins.toolbar.minHeight}px + ${theme.spacing(1.25)} + max(12px, env(safe-area-inset-top)))`,
        }}
      />

      {/* Content under header */}
      <Box
        sx={{
          px: 2,
          pt: 2,
          // reserve space for the fixed BottomNavigation so cards aren't hidden
          pb: "calc(96px + env(safe-area-inset-bottom))",
        }}
      >
        <Box sx={{ maxWidth: 480, mx: "auto" }}>
          <GoalCard done={3} goal={4} />

          <Box sx={{ mt: 2 }}>
            <AppTabs />
          </Box>

          {/* Search field that navigates to /search?q=... */}
          <Box sx={{ mt: 2 }}>
            <SearchBar
              placeholder="Search workouts, trainers..."
              value={homeQuery}
              onChange={(e) => setHomeQuery(e.target.value)}
              onSubmit={() => {
                const q = homeQuery.trim();
                if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
                else navigate(`/search`);
              }}
            />
          </Box>

          {/* Most popular workouts */}
          <Box sx={{ mt: 2 }}>
            <CarouselRatio title="Most popular workouts" items={popularItems} />
          </Box>

          {/* Quick workouts */}
          <Box sx={{ mt: 2 }}>
            <CarouselRatio title="Quick workouts" items={quickItems} />
          </Box>

          {/* Categories */}
          <Box sx={{ mt: 2 }}>
            <Categories
              onSelect={(key) => {
                console.log("Go to /category/", key);
              }}
            />
          </Box>
        </Box>
      </Box>

      {renderMenu}
    </Box>
  );
}
