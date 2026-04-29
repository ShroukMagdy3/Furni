import React from "react";
import couchImg from "./../assets/couch.png";
import { Box, Typography, Button, Container } from "@mui/material";

export default function HeroSection() {
  return (
    <Box
      sx={{
        backgroundColor: "#3b5d50",
        color: "white",
        py: { xs: 6, md: 10 },
        overflow: "hidden", 
      }}
    >
      <Container>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            gap: 5,
          }}
        >
          <Box
            sx={{
              maxWidth: 500,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: "800",
                mb: 2,
                fontSize: { xs: "2rem", md: "3rem" },
                lineHeight: 1.2,
              }}
            >
              Modern Interior Design Studio
            </Typography>

            <Typography sx={{ opacity: 0.8, mb: 3 }}>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1,
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "#f9bf29",
                  color: "#414040",
                  fontWeight: "bold",
                  borderRadius: "30px",
                  px: 4,
                  py: 1.2,
                }}
              >
                Shop Now
              </Button>

              <Button
                variant="outlined"
                sx={{
                  color: "white",
                  borderColor: "#46695c",
                  fontWeight: "bold",
                  borderRadius: "30px",
                  px: 4,
                  py: 1.2,
                  border: "1px solid rgb(196, 194, 194)",
                }}
              >
                Explore
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" },
              position: "relative",
            }}
          >
            <Box
              component="img"
              src={couchImg}
              alt="sofa"
              sx={{
                width: { xs: "90%", sm: "80%", md: "120%" },
                maxWidth: "unset",
                transform: { md: "translateX(80px)", xs: "none" },
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
