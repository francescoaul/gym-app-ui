// components/Tabs.jsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs1() {
  const [value, setValue] = React.useState(0);
  const handleChange = (_e, newValue) => {
    setValue(newValue);
  };

return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="Discover tabs"
        variant="fullWidth"
        textColor="inherit"
        sx={{
          color: '#fff',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          minHeight: 44,
          '& .MuiTab-root': {
            color: 'rgba(255,255,255,0.7)',
            textTransform: 'none',
            fontWeight: 600,
            minHeight: 44,
            minWidth: 'auto',
          },
          '& .MuiTab-root.Mui-selected': {
            color: '#fff',
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#6EC1FF',
            height: 3,
            borderRadius: 2,
          },
        }}
      >
        <Tab label="Discover" />
        <Tab label="Trainers" />
        <Tab label="My plan" />
      </Tabs>
    </Box>
  );
}
