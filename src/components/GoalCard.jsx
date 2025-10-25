
// src/components/GoalCard.jsx

import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

// Pass done/goal (or just use the defaults to see it working)
export default function BasicCard({ done = 3, goal = 4 }) {
  const pct = goal > 0 ? Math.max(0, Math.min(100, Math.round((done / goal) * 100))) : 0;

  return (
    <Card
      sx={{
        minWidth: 275,
        bgcolor: '#121212',         
        color: '#fff',              
        borderRadius: 3,
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
      }}
    >
      <CardContent>
        <Typography gutterBottom sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
          Weekly goal
        </Typography>

        <Typography variant="h5" component="div">
          You’ve done {done} workout{done === 1 ? '' : 's'} this week!
        </Typography>

        <Typography sx={{ color: 'rgba(255,255,255,0.7)', mb: 1.5 }}>
          {pct}% of your weekly goal is completed
        </Typography>

        <Box sx={{ mt: 1.5 }}>
          <LinearProgress
            variant="determinate"
            value={pct}
            sx={{
              height: 8,
              borderRadius: 999,
              bgcolor: 'rgba(255,255,255,0.12)',           
              '& .MuiLinearProgress-bar': {
                bgcolor: '#6EC1FF',                        
                borderRadius: 999,
              },
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
