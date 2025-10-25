// src/components/Categories.jsx
import * as React from "react";
import { Box, Stack, ButtonBase, Typography } from "@mui/material";

import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FitnessCenterOutlinedIcon from "@mui/icons-material/FitnessCenterOutlined";
import TimerOutlinedIcon from "@mui/icons-material/TimerOutlined";
import SelfImprovementOutlinedIcon from "@mui/icons-material/SelfImprovementOutlined";

const ITEMS = [
  { key: "cardio",    label: "Cardio",    icon: <FavoriteBorderOutlinedIcon fontSize="medium" /> },
  { key: "strength",  label: "Strength",  icon: <FitnessCenterOutlinedIcon   fontSize="medium" /> },
  { key: "endurance", label: "Endurance", icon: <TimerOutlinedIcon           fontSize="medium" /> },
  { key: "wellness",  label: "Wellness",  icon: <SelfImprovementOutlinedIcon fontSize="medium" /> },
];

// per-category icon colors
const COLORS = {
  cardio:    "rgb(230, 173, 236)",
  strength:  "rgb(121, 151, 255)",
  endurance: "rgb(220, 255, 121)",
  wellness:  "rgb(121, 215, 255)",
};

export default function Categories({
  items = ITEMS,
  onSelect = (key) => console.log("Selected:", key),
}) {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      sx={{ overflowX: "hidden", pb: 0.5 }}
    >
      {items.map((it) => (
        <Box
          key={it.key}
          sx={{
            width: 72,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.75,
          }}
        >
          <ButtonBase
            aria-label={it.label}
            onClick={() => onSelect(it.key)}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              width: 72,
              height: 72,
              opacity: 1,
              backgroundColor: "rgb(40, 36, 35)",
              borderRadius: "12px",
              boxShadow: "0 0 0 rgba(0,0,0,0.08)",
              border: 0,
              cursor: "pointer",
              color: "rgba(255,255,255,0.92)", // text color (label below)
              py: 1.25,
              transition: "transform 120ms ease, background 120ms ease",
              "&:hover": { transform: "translateY(-1px)" },
              "&:active": { transform: "translateY(0)" },
            }}
          >
            <Box sx={{ height: 0 }} />
            {React.cloneElement(it.icon, { sx: { color: COLORS[it.key] } })} {/* 👈 set icon color */}
            <Box sx={{ height: 0 }} />
          </ButtonBase>

          <Typography
            variant="body2"
            sx={{
              width: "100%",
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
              fontFamily: "Gelion, Helvetica, Arial, sans-serif",
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            {it.label}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}
