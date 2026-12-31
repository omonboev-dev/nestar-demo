import { useState } from "react";
import { Box, Stack } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TrendPropertyCard from "./TrendPropertyCard";

// Hozircha hard code: keyin backend'dan keladi
const property = {
  propertyTitle: "Kingston Buildings",
  propertyDesc: "no description",
  propertyImage: "/img/banner/types/house.webp",
  propertyPrice: 10,
  propertyBeds: 2,
  propertyRooms: 5,
  propertySquare: 150,
  propertyViews: 100,
  propertyLikes: 100,
  liked: true,
};

const TrendProperties = () => {
  const [trendProperties, setTrendProperties] = useState<any[]>([
    property,
    property,
    property,
    property,
    property,
    property,
    property,
  ]);

  return (
    <Stack className={"trend-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Trend Properties</span>
            <p>Trend is based on likes</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"pagination-box"}>
              <WestIcon className={"swiper-trend-prev"} />
              <EastIcon className={"swiper-trend-next"} />
            </div>
          </Box>
        </Stack>

        <Stack className={"card-box"}>
          {trendProperties.length === 0 ? (
            <Box component={"div"} className={"empty-list"}>
              Trends Empty
            </Box>
          ) : (
            <Swiper
              className={"trend-property-swiper"}
              slidesPerView={"auto"}
              spaceBetween={25}
              modules={[Navigation]}
              navigation={{
                prevEl: ".swiper-trend-prev",
                nextEl: ".swiper-trend-next",
              }}
            >
              {trendProperties.map((property, index) => (
                <SwiperSlide key={index} className={"trend-property-slide"}>
                  <TrendPropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TrendProperties;
