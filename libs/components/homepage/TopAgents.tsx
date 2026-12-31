import { useState } from "react";
import Link from "next/link";
import { Box, Stack } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopAgentCard from "./TopAgentCard";

const TopAgents = ({ initialInput }: any) => {
  const [topAgents, setTopAgents] = useState<any[]>(initialInput);

  return (
    <Stack className={"top-agents"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Top Agents</span>
            <p>Our Top Agents always ready to serve you</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <Link href={"/agent"} className={"more-box"}>
              <span>See All Agents</span>
              <img src="/img/icons/rightup.svg" alt="" />
            </Link>
          </Box>
        </Stack>

        <Stack className={"wrapper"}>
          <Box component={"div"} className={"switch-btn swiper-agents-prev"}>
            <ArrowBackIosNewIcon />
          </Box>
          <Box component={"div"} className={"card-wrapper"}>
            <Swiper
              className={"top-agents-swiper"}
              slidesPerView={"auto"}
              spaceBetween={25}
              modules={[Navigation]}
              navigation={{
                prevEl: ".swiper-agents-prev",
                nextEl: ".swiper-agents-next",
              }}
            >
              {topAgents.map((agent, index) => (
                <SwiperSlide key={index} className={"top-agents-slide"}>
                  <TopAgentCard agent={agent} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
          <Box component={"div"} className={"switch-btn swiper-agents-next"}>
            <ArrowForwardIosIcon />
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

// Hozircha hard code: keyin backend'dan keladi
const agent = {
  memberNick: "Martin",
  memberType: "Agent",
  memberImage: "/img/profile/girl.svg",
};

TopAgents.defaultProps = {
  initialInput: [
    agent,
    agent,
    agent,
    agent,
    agent,
    agent,
    agent,
  ],
};

export default TopAgents;
