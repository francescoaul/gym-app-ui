// Carousel.jsx 

import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

const defaultItems = [
  {
    src: "https://images.unsplash.com/photo-1502657877623-f66bf489d236",
    title: "Night view",
    description: "4.21M views",
    focus: "center 40%",
  },
  {
    src: "https://images.unsplash.com/photo-1527549993586-dff825b37782",
    title: "Lake view",
    description: "4.74M views",
    focus: "center 35%",
  },
  {
    src: "https://images.unsplash.com/photo-1532614338840-ab30cf10ed36",
    title: "Mountain view",
    description: "3.98M views",
    focus: "center 45%",
  },
];

// Layout & behavior
const RADIUS = 20;
const HEIGHT = 194;
const GAP = 12;
const PEEK_RIGHT = 40;

// Looping/auto-scroll settings
const LOOPS = 3;
const SPEED = 0.6;          // px per frame
const RESUME_AFTER_MS = 2000;

export default function CarouselRatio({
  title = "Most popular workouts",
  items = defaultItems,
}) {
  const trackRef = React.useRef(null);
  const rafRef = React.useRef(null);
  const resumeTimerRef = React.useRef(null);
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const looped = React.useMemo(
    () => Array.from({ length: LOOPS }).flatMap(() => items),
    [items]
  );

  React.useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    requestAnimationFrame(() => {
      const oneLoopWidth = el.scrollWidth / LOOPS;
      el.scrollLeft = oneLoopWidth; // start in middle
    });
  }, []);

  const handleWrap = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const oneLoopWidth = el.scrollWidth / LOOPS;
    const left = el.scrollLeft;
    const pad = 2;
    if (left <= pad) el.scrollLeft = left + oneLoopWidth;
    else if (left >= oneLoopWidth * 2 - pad) el.scrollLeft = left - oneLoopWidth;
  }, []);

  const step = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollLeft += SPEED;
    handleWrap();
    rafRef.current = requestAnimationFrame(step);
  }, [handleWrap]);

  const startAutoplay = React.useCallback(() => {
    if (reducedMotion || rafRef.current) return;
    rafRef.current = requestAnimationFrame(step);
  }, [reducedMotion, step]);

  const stopAutoplay = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    startAutoplay();
    return () => {
      stopAutoplay();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [startAutoplay, stopAutoplay]);

  const pauseThenResume = () => {
    stopAutoplay();
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(startAutoplay, RESUME_AFTER_MS);
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" component="h2" sx={{ color: "#fff", fontWeight: 700 }} gutterBottom>
        {title}
      </Typography>

      <Box
        ref={trackRef}
        onScroll={handleWrap}
        onMouseEnter={stopAutoplay}
        onMouseLeave={startAutoplay}
        onTouchStart={stopAutoplay}
        onTouchEnd={pauseThenResume}
        role="region"
        aria-roledescription="carousel"
        aria-label={title}
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: `${GAP}px`,
          py: 1,
          width: "100%",
          scrollSnapType: "x proximity",
          scrollPaddingLeft: 0,
          scrollPaddingRight: `${PEEK_RIGHT}px`,
          msOverflowStyle: "none",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          "& > *": { scrollSnapAlign: "start" },
        }}
      >
        {looped.map((item, i) => (
          <Card
            key={`${item.title}-${i}`}
            sx={{
              flex: `0 0 calc(100% - ${PEEK_RIGHT + GAP}px)`,
              minWidth: `calc(100% - ${PEEK_RIGHT + GAP}px)`,
              height: HEIGHT,
              borderRadius: `${RADIUS}px`,
              position: "relative",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.12)",
              bgcolor: "transparent",
              color: "#fff",
            }}
          >
            <CardMedia
              component="img"
              image={`${item.src}?h=${HEIGHT * 2}&fit=crop&auto=format`}
              srcSet={`${item.src}?h=${HEIGHT * 2}&fit=crop&auto=format&dpr=2 2x`}
              alt={item.title}
              loading="lazy"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: item.focus || "center", // 👈 controlled framing
              }}
            />
            <CardContent
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                p: 2,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.75) 100%)",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden", // 👈 clamp to 1 line
                }}
              >
                {item.title}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
