import React from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  CardMedia,
  CardContent,
} from "@mui/material";
import product1 from "./../assets/product-1.png";
import product2 from "./../assets/product-2.png";
import product3 from "./../assets/product-3.png";

const products = [
  { img: product1, name: "Nordic Chair", price: "$50.00" },
  { img: product2, name: "Kruzo Aero Chair", price: "$78.00" },
  { img: product3, name: "Ergonomic Chair", price: "$43.00" },
];

export default function CraftedSection() {
  return (
    <Box sx={{ backgroundColor: "#eee", padding: "40px 0px" }}>
      <Container sx={{ py: 5 }}>
        <Box
          sx={{
            display: "flex",
            gap: 4,
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "center", md: "flex-start" },
          }}
        >
          <Box
            sx={{
              flex: { xs: "1 1 auto", md: "0 0 250px" },
              textAlign: { xs: "center", md: "left" },
              mb: { xs: 4, md: 0 },
            }}
          >
            <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ pb: 2 }}>
              Crafted with excellent material.
            </Typography>
            <Typography sx={{ color: "#979797", pb: 2 }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
              et aliquid dignissimos eligendi cumque.
            </Typography>
            <Button
              variant="contained"
              sx={{
                mt: 3,
                backgroundColor: "#1a1a1a",
                borderRadius: "50px",
                px: 5,
                py: 1.5,
                "&:hover": { backgroundColor: "#3b5d50" },
              }}
            >
              Explore
            </Button>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              gap: 3,
              flexWrap: "wrap", 
              justifyContent: "center",
            }}
          >
            {products.map((item, i) => (
              <Box
                key={i}
                sx={{
                  
                  flex: { 
                    xs: "1 1 100%", 
                    sm: "1 1 calc(45% - 24px)", 
                    md: "1 1 200px" 
                  },
                  maxWidth: { xs: "350px", md: "250px" },
                  textAlign: "center"
                }}
              >
                <CardMedia
                  component="img"
                  image={item.img}
                  sx={{ width: "100%" }}
                />
                <CardContent sx={{ pt: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: "500" }}>
                    {item.name}
                  </Typography>
                  <Typography variant="h5" sx={{ pt: 1, fontWeight: "900" }}>
                    {item.price}
                  </Typography>
                </CardContent>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}