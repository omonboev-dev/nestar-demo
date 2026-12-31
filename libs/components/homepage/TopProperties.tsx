import { useState } from "react";
import { Box, Stack } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopPropertyCard from "./TopPropertyCard";

const TopProperties = ({ initialInput }: any) => {
  const [topProperties, setTopProperties] = useState<any[]>(initialInput);

  return (
    <Stack className={"top-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Top Properties</span>
            <p>Check out our Top Properties</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"pagination-box"}>
              <WestIcon className={"swiper-top-prev"} />
              <EastIcon className={"swiper-top-next"} />
            </div>
          </Box>
        </Stack>

        <Stack className={"card-box"}>
          <Swiper
            className={"top-property-swiper"}
            slidesPerView={"auto"}
            spaceBetween={25}
            modules={[Navigation]}
            navigation={{
              prevEl: ".swiper-top-prev",
              nextEl: ".swiper-top-next",
            }}
          >
            {topProperties.map((property, index) => (
              <SwiperSlide key={index} className={"top-property-slide"}>
                <TopPropertyCard property={property} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>
      </Stack>
    </Stack>
  );
};

// Hozircha hard code: keyin backend'dan keladi
const property = {
  propertyTitle: "Run Will Buildings",
  propertyDesc: "Seoul Gangnam Apartments",
  propertyImage: "/img/banner/types/apartment.webp",
  propertyPrice: 420000,
  propertyBeds: 3,
  propertyRooms: 7,
  propertySquare: 250,
  propertyViews: 120,
  propertyLikes: 200,
  liked: false,
};

TopProperties.defaultProps = {
  initialInput: [
    property,
    property,
    property,
    property,
    property,
    property,
    property,
  ],
};

export default TopProperties;
