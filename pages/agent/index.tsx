import { useState } from "react";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import AgentCard from "@/libs/components/agent/AgentCard";
import { Box, Button, Menu, MenuItem, Stack, Typography } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { NextPage } from "next";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

// Hozircha hard code: keyin backend'dan keladi
const initialAgents = [
  {
    memberNick: "Simon",
    memberImage: "/img/profile/agent.png",
    memberProperties: 0,
    memberViews: 23,
    memberLikes: 13,
  },
  {
    memberNick: "Sambro",
    memberImage: "/img/profile/defaultUser.svg",
    memberProperties: 0,
    memberViews: 10,
    memberLikes: 4,
  },
  {
    memberNick: "Ericson",
    memberImage: "/img/profile/agent.png",
    memberProperties: 0,
    memberViews: 9,
    memberLikes: 4,
  },
  {
    memberNick: "Acel",
    memberImage: "/img/profile/girl.svg",
    memberProperties: 1,
    memberViews: 27,
    memberLikes: 5,
  },
  {
    memberNick: "Annie",
    memberImage: "/img/profile/girl.svg",
    memberProperties: 2,
    memberViews: 48,
    memberLikes: 20,
  },
  {
    memberNick: "Shawn",
    memberImage: "/img/profile/defaultUser.svg",
    memberProperties: 2,
    memberViews: 73,
    memberLikes: 27,
  },
  {
    memberNick: "John",
    memberImage: "/img/profile/agent.png",
    memberProperties: 0,
    memberViews: 32,
    memberLikes: 22,
  },
  {
    memberNick: "Justin",
    memberImage: "/img/profile/defaultUser.svg",
    memberProperties: 4,
    memberViews: 54,
    memberLikes: 28,
  },
  {
    memberNick: "Martin",
    memberImage: "/img/profile/agent.png",
    memberProperties: 4,
    memberViews: 112,
    memberLikes: 30,
  },
];
const sorts = ["Recent", "Oldest", "Likes", "Views"];

const AgentList: NextPage = () => {
  const device = useDeviceDetect();

  const [agents, setAgents] = useState<any[]>(initialAgents);
  const [searchText, setSearchText] = useState<string>("");
  const [sort, setSort] = useState<string>("Recent");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const sortHandler = (value: string) => {
    setSort(value);
    setAnchorEl(null);
  };

  if (device === "mobile") {
    return <Stack>AGENTS LIST MOBILE</Stack>;
  } else {
    return (
      <div id="agent-list-page">
        <Stack className="container">
          <Stack className={"filter"}>
            <Box component={"div"} className={"left"}>
              <input
                type={"text"}
                placeholder={"Search for an agent"}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Box>
            <Box component={"div"} className={"right"}>
              <span>Sort by</span>
              <Button
                onClick={(e) => setAnchorEl(e.currentTarget)}
                endIcon={<KeyboardArrowDownRoundedIcon />}
              >
                {sort}
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
              >
                {sorts.map((value) => (
                  <MenuItem key={value} onClick={() => sortHandler(value)}>
                    {value}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Stack>

          <Stack className={"card-wrap"}>
            {agents.map((agent) => (
              <AgentCard key={agent.memberNick} agent={agent} />
            ))}
          </Stack>

          <Typography className={"total"}>
            Total {agents.length} agents available
          </Typography>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(AgentList);
