import React from 'react';
import { AppBar, Toolbar, Box } from '@mui/material';
import qp_logo from '../Assets/quickplay-logo-color-white.png';

const Header = () => {
  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: '#222222', 
        top: 0,
        minHeight: '100px', // Keeping minimum height
        height: '100px', // Fixed height, could be adjusted
        overflow: 'hidden'
      }}
    >
      <Toolbar
        sx={{ 
          display: 'flex', 
          alignItems: 'center',
          height: '100%',
          padding: '0' 
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <img src={qp_logo} alt="Quickplay Logo" style={{width: '100%', maxWidth: '208px', height: 'auto'}} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
