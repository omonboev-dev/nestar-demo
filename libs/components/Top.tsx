import Link from "next/link";
import { Box, Stack } from "@mui/material";

const Top = () => {
  return (
    <Stack className={"navbar"}>
      <Stack className={"navbar-main"}>
        <Stack className={"container"}>
          <Box component={"div"} className={"logo-box"}>
            <Link href={"/"}>
              <img src="/img/logo/logoWhite.svg" alt="Nestar" />
            </Link>
          </Box>

          <Box component={"div"} className={"router-box"}>
            <Link href={"/"}>
              <div>Home</div>
            </Link>
            <Link href={"/property"}>
              <div>Properties</div>
            </Link>
            <Link href={"/agent"}>
              <div>Agents</div>
            </Link>
            <Link href={"/community"}>
              <div>Community</div>
            </Link>
            <Link href={"/cs"}>
              <div>CS</div>
            </Link>
          </Box>

          <Box component={"div"} className={"user-box"}>
            <div className={"login-user"}>
              <img src="/img/profile/defaultUser.svg" alt="user" />
            </div>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Top;
