import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box 
      component="footer" 
      sx={{ 
        padding: '2px', 
        backgroundColor: '#222222', 
        color: '#fff',
        position: 'fixed',
        textAlign: 'center',
        bottom: '0px',
        width: '100%',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Typography variant="body2">
        &copy; Quickplay
      </Typography>
    </Box>
  );
};

export default Footer;
