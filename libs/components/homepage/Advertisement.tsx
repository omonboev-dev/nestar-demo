import { Stack } from "@mui/material";

const Advertisement = () => {
  return (
    <Stack className={"video-frame"}>
      <video autoPlay muted loop playsInline preload="auto">
        <source src="/video/ads.mov" type="video/mp4" />
      </video>
    </Stack>
  );
};

export default Advertisement;
