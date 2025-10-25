// src/components/SearchBar.jsx
import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";

const SearchRoot = styled("form")(({ theme }) => ({       
  position: "relative",
  width: "100%",
  borderRadius: theme.shape.borderRadius * 1.5,
  backgroundColor: alpha(theme.palette.common.white, 0.08),
  border: "1px solid rgba(255,255,255,0.12)",
  transition: "background-color .2s ease, border-color .2s ease",
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.12),
    borderColor: "rgba(255,255,255,0.2)",
  },
}));

const PLACEHOLDER = "rgba(255,255,255,0.6)";

const SearchIconWrapper = styled("div")(({ theme }) => ({
  position: "absolute",
  height: "100%",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  paddingLeft: theme.spacing(1.5),
  color: PLACEHOLDER,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "#fff",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.25, 1.5, 1.25, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    lineHeight: 1.4,
    "::placeholder": {
      color: "rgba(255,255,255,0.6)",
      opacity: 1,
    },
  },
}));

export default function SearchBar({
  placeholder = "Search…",
  value,
  onChange,
  onSubmit,             
}) {
  return (
    <Box>
      <SearchRoot
        onSubmit={(e) => {
          e.preventDefault();     
          if (onSubmit) onSubmit();
        }}
      >
        <SearchIconWrapper>
          <SearchIcon />
        </SearchIconWrapper>
        <StyledInputBase
          placeholder={placeholder}
          inputProps={{ "aria-label": "search" }}
          value={value}
          onChange={onChange}
        />
      </SearchRoot>
    </Box>
  );
}
