import React from "react";
import { Container, Typography, Box } from "@mui/material";
import img from "./../assets/why-choose-us-img.jpg";
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ContactSupportIcon from '@mui/icons-material/ContactSupport';
import RecyclingIcon from '@mui/icons-material/Recycling';

export default function WhyChooseUs() {
  const features = [
    {
      title: "Fast & Free Shipping",
      desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
      icon: <LocalShippingIcon fontSize="large"  />,
    },
    {
      title: "Easy to Shop",
      desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
      icon: <ShoppingBagIcon fontSize="large" />,
    },
    {
      title: "24/7 Support",
      desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
      icon: <ContactSupportIcon  fontSize="large"/>,
    },
    {
      title: "Hassle Free Returns",
      desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
      icon: <RecyclingIcon fontSize="large"/>,
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#eee", padding: "40px 0px" }}>
  <Container sx={{ py: { xs: 4, md: 8 } }}>
    <Box
      sx={{
        display: "flex",
        gap: { xs: 5, md: 10 },
        flexDirection: { xs: "column", md: "row" }, 
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Box sx={{ flex: "1 1 300px", width: "100%" }}>
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: "500", 
            fontSize: { xs: "2rem", md: "3rem" }, 
            textAlign: { xs: "center", md: "left" } 
          }} 
          gutterBottom
        >
          Why Choose Us
        </Typography>

        <Typography 
          sx={{ 
            color: "#302f2f", 
            textAlign: { xs: "center", md: "left" },
            mb: 4 
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Molestias fuga molestiae accusamus rem
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          {features.map((item, index) => (
            <Box
              key={index}
              sx={{
                flex: { xs: "1 1 calc(50% - 16px)", sm: "1 1 45%" },
                minWidth: { xs: "140px", md: "200px" },
                p: { xs: 1, md: 2 },
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "center", md: "flex-start" },
                textAlign: { xs: "center", md: "left" },
                gap: 1,
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 1
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    left: 15,
                    top: 10,
                    backgroundColor: "#CBD5D1",
                    zIndex: 1,
                  }}
                />
                <Box sx={{ fontSize: 28, position: "relative", zIndex: 2 }}>
                  {item.icon}
                </Box>
              </Box>

              <Typography variant="subtitle1" sx={{ fontWeight: "600" }}>
                {item.title}
              </Typography>

              <Typography variant="body2" sx={{ color: "#818181" }}>
                {item.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box 
        sx={{ 
          flex: "1 1 300px", 
          width: "100%",
          display: "flex",
          justifyContent: "center" 
        }}
      >
        <Box
          component="img"
          src={img}
          alt="why us"
          sx={{
            width: "100%",
            maxWidth: { xs: "100%", md: "500px" },
            height: "auto",
            borderRadius: "20px",
          }}
        />
      </Box>
    </Box>
  </Container>
</Box>
  );
}
