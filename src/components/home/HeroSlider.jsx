import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import christms1 from "../../assets/heroImg/christms1.jpeg";
import christms from "../../assets/heroImg/christms.jpeg";
import christms_xs from "../../assets/heroImg/christms_xs.jpeg";

// Pair desktop (wide) and mobile (cropped/square) images per slide
const slides = [
  {
    desktop: christms,
    mobile: christms_xs,
    alt: "S Mark seasonal hero banner",
  },
  {
    desktop:
      "https://res.cloudinary.com/djc8opvcg/image/upload/v1786338161/S_mark/hero_banner/Hero_Banner_01_miv45f.webp",
    mobile:
      "https://res.cloudinary.com/djc8opvcg/image/upload/t_landscape_right/v1786338161/S_mark/hero_banner/Hero_Banner_01_miv45f.webp",
    alt: "S Mark sustainable pest management banner",
  },
  {
    desktop:
      "https://res.cloudinary.com/djc8opvcg/image/upload/v1786338162/S_mark/hero_banner/Hero_banner_02_xfaymc.webp",
    mobile:
      "https://res.cloudinary.com/djc8opvcg/image/upload/t_landscape_right/v1786338162/S_mark/hero_banner/Hero_banner_02_xfaymc.webp",
    alt: "S Mark industrial IoT and R&D banner",
  },
  {
    desktop:
      "https://res.cloudinary.com/djc8opvcg/image/upload/v1786338170/S_mark/hero_banner/Hero_banner_03_qoz0me.png",
    mobile:
      "https://res.cloudinary.com/djc8opvcg/image/upload/v1786338170/S_mark/hero_banner/Hero_banner_03_qoz0me.png",
    alt: "S Mark integrated pest management solutions",
  },
];

const SLIDE_DURATION = 5500;

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <Box
      component="section"
      aria-label="Hero showcase"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1,
        height: { xs: "35vh", sm: "45vh", md: "720px" },
        minHeight: { xs: 260, sm: 360 },
        maxHeight: { xs: 420, sm: 540, md: 720 },
        width: "100%",
        bgcolor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {slides.map((slide, index) => {
        const isActive = currentIndex === index;
        return (
          <Box
            key={slide.desktop}
            component="picture"
            aria-hidden={!isActive}
            sx={{
              width: "100%",
              height: "100%",
              position: "absolute",
              inset: 0,
              opacity: isActive ? 1 : 0,
              visibility: isActive ? "visible" : "hidden",
              transition: "opacity 1.2s ease-in-out, visibility 1.2s ease-in-out",
              pointerEvents: isActive ? "auto" : "none",
            }}
          >
            <source media="(max-width: 899.95px)" srcSet={slide.mobile} />
            <Box
              component="img"
              src={slide.desktop}
              alt={slide.alt ?? `Hero ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding={index === 0 ? "sync" : "async"}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: { xs: "cover", sm: "cover", md: "cover" },
                objectPosition: "center",
                display: "block",
              }}
            />
          </Box>
        );
      })}
    </Box>
  );
}