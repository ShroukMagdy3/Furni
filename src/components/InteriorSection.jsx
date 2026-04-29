import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import product1 from "./../assets/product-1.png";
import product2 from "./../assets/product-2.png";
import product3 from "./../assets/product-3.png";
import img1 from "../assets/img-grid-1.jpg";
import img2 from "../assets/img-grid-2.jpg";
import img3 from "../assets/img-grid-3.jpg";

const bullets = [
  "Donec vitae odio quis nisl dapibus malesuada",
  "Donec vitae odio quis nisl dapibus malesuada",
  "Donec vitae odio quis nisl dapibus malesuada",
  "Donec vitae odio quis nisl dapibus malesuada",
];
const products = [
  {
    img: product1,
    name: "Nordic Chair",
  },
  {
    img: product2,
    name: "Kruzo Aero Chair",
  },
  {
    img: product3,
    name: "Ergonomic Chair",
  },
];

export default function InteriorSection() {
  return (
    <>
      <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: "#eee" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              gap: { xs: 4, md: 10 },
              alignItems: "center",
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            <Box sx={{ flex: 1.5, width: { xs: "100%", md: "auto" } }}>
              <Box sx={{ position: "relative" , overflow: "hidden"}}>
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    height: { xs: 280, sm: 380, md: 520 },
                    mb: { xs: "15%", md: "10%" },
                  }}
                >
                  <Box
                    component="img"
                    src={img1}
                    alt="Interior"
                    sx={{
                      position: "absolute",
                      left: { xs: 0, md: "-20px" },
                      width: "70%",
                      height: "100%",
                      borderRadius: 4,
                      objectFit: "cover",
                    }}
                  />

                  <Box
                    component="img"
                    src={img2}
                    alt="Room"
                    sx={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      width: "40%",
                      height: "35%",
                      borderRadius: 4,
                      objectFit: "cover",
                    }}
                  />

                  <Box
                    component="img"
                    src={img3}
                    alt="Stool"
                    sx={{
                      position: "absolute",
                      right: "10px",
                      bottom: "-10%",
                      width: "55%",
                      height: "70%",
                      borderRadius: 4,
                      zIndex: 2,
                      objectFit: "cover",
                    }}
                  />
                </Box>
              </Box>
            </Box>

            <Box sx={{ flex: 1, width: { xs: "100%", md: "auto" } }}>
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ mb: 2, fontSize: { xs: "1.5rem", md: "2.125rem" } }}
              >
                We Help You Make Modern Interior Design
              </Typography>

              <Typography
                sx={{ color: "gray", lineHeight: 1.9, mb: 3, fontSize: 15 }}
              >
                Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
                quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
                vulputate velit imperdiet dolor tempor tristique. Pellentesque
                habitant morbi tristique senectus et netus et malesuada.
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 1 }}>
                {bullets.map((text, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      width: { xs: "100%", sm: "45%" },
                    }}
                  >
                    <FiberManualRecordIcon
                      sx={{
                        fontSize: 10,
                        color: "#3b5d50",
                        mt: "5px",
                        flexShrink: 0,
                      }}
                    />
                    <Typography sx={{ fontSize: 14, color: "#555" }}>
                      {text}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Button
                variant="contained"
                sx={{
                  mt: 4,
                  backgroundColor: "#1a1a1a",
                  borderRadius: "50px",
                  px: 5,
                  py: 1.5,
                  fontSize: 15,
                  "&:hover": { backgroundColor: "#3b5d50" },
                }}
              >
                Explore
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: "#eee" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              gap: { xs: 4, md: 2 },
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            {products.map((item, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  flex: 1,
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#93aca03d",
                    borderRadius: 3,
                    minWidth: { xs: 90, md: 110 },
                    height: { xs: 90, md: 110 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.name}
                    sx={{ width: "85%", height: "85%", objectFit: "contain" }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      mb: 0.5,
                      fontWeight: "600",
                      fontSize: { xs: 14, md: 16 },
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 13, color: "gray", lineHeight: 1.7, mb: 1 }}
                  >
                    Donec facilisis quam ut purus rutrum lobortis. Donec vitae
                    odio
                  </Typography>
                  <Typography
                    component="a"
                    href="#"
                    sx={{
                      fontSize: 13,
                      color: "#3b5d50",
                      fontWeight: 500,
                      textDecoration: "none",
                      "&:hover": { color: "#aaaaaa" },
                    }}
                  >
                    Read More
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}
