import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import {  Container } from "@mui/material";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkStyle = {
    color: "#d1cfcf",
    position: "relative",
    "&::after": {
      content: '""', position: "absolute",
      left: 0, bottom: 0, width: "0%", height: "5px",
      backgroundColor: "#f9bf29", transition: "0.3s",
    },
    "&:hover::after": { width: "90%" },
  };

  return (
    <>

        <AppBar position="static" sx={{ backgroundColor: "#3b5d50", px: 3 , py:2 }}>
          <Container>
        <Toolbar sx={{ justifyContent: "space-between" }}>


          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            Furni<Box component="span" sx={{ color: "#72ad97" }}>.</Box>
          </Typography>

          <Toolbar >
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, alignItems: "center" }}>
            <Button sx={linkStyle}>Home</Button>
            <Button sx={linkStyle}>Shop</Button>
            <Button sx={linkStyle}>About</Button>
            <Button sx={linkStyle}>Services</Button>
            <Button sx={linkStyle}>Blog</Button>
            <Button sx={linkStyle}>Contact</Button>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 , marginLeft:"40px" }}>
            <IconButton sx={{ color: "#d1cfcf" , marginRight:"20px" }}><PersonIcon /></IconButton>
            <IconButton sx={{ color: "#d1cfcf" }}><ShoppingCartIcon /></IconButton>
          </Box>
          </Toolbar>

          <IconButton sx={{ display: { xs: "flex", md: "none" }, color: "white" }} onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>

        </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }}>
          <List>
            <ListItem disablePadding><ListItemButton><ListItemText primary="Home" /></ListItemButton></ListItem>
            <ListItem disablePadding><ListItemButton><ListItemText primary="Shop" /></ListItemButton></ListItem>
            <ListItem disablePadding><ListItemButton><ListItemText primary="About" /></ListItemButton></ListItem>
            <ListItem disablePadding><ListItemButton><ListItemText primary="Services" /></ListItemButton></ListItem>
            <ListItem disablePadding><ListItemButton><ListItemText primary="Blog" /></ListItemButton></ListItem>
            <ListItem disablePadding><ListItemButton><ListItemText primary="Contact" /></ListItemButton></ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
  
}