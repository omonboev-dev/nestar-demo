import { useState } from "react";
import Link from "next/link";
import { Box, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import PopularPropertyCard from "./PopularPropertyCard";

const PopularProperties = ({ initialInput }: any) => {
  const [popularProperties, setPopularProperties] = useState<any[]>(initialInput);

  return (
    <Stack className={"popular-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Popular Properties</span>
            <p>Popularity is based on views</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <Link href={"/property"} className={"more-box"}>
              <span>See All Categories</span>
              <img src="/img/icons/rightup.svg" alt="" />
            </Link>
          </Box>
        </Stack>

        <Stack className={"card-box"}>
          <Swiper
            className={"popular-property-swiper"}
            slidesPerView={"auto"}
            spaceBetween={35}
          >
            {popularProperties.map((property, index) => (
              <SwiperSlide key={index} className={"popular-property-slide"}>
                <PopularPropertyCard property={property} />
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
  propertyTitle: "Busan City Hall Apartments",
  propertyDesc: "Good wills",
  propertyImage: "/img/banner/types/apartment.webp",
  propertyPrice: 520000,
  propertyBeds: 3,
  propertyRooms: 7,
  propertySquare: 220,
  propertyViews: 50,
  propertyLikes: 250,
  liked: true,
};

PopularProperties.defaultProps = {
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

export default PopularProperties;
