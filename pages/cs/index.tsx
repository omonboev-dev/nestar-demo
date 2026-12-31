import { useState } from "react";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Notice from "@/libs/components/cs/Notice";
import Faq from "@/libs/components/cs/Faq";
import { Box, Stack } from "@mui/material";
import { NextPage } from "next";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const CS: NextPage = () => {
  const device = useDeviceDetect();

  const [tab, setTab] = useState<string>("notice");

  if (device === "mobile") {
    return <Stack>CS MOBILE</Stack>;
  } else {
    return (
      <div id="cs-page">
        <Stack className="container">
          <Box component={"div"} className={"cs-info"}>
            <strong>CS center</strong>
            <p>I will answer your questions</p>
          </Box>

          <Box component={"div"} className={"cs-tabs"}>
            <button
              className={tab === "notice" ? "active" : ""}
              onClick={() => setTab("notice")}
            >
              Notice
            </button>
            <button
              className={tab === "faq" ? "active" : ""}
              onClick={() => setTab("faq")}
            >
              FAQ
            </button>
          </Box>

          {tab === "notice" ? <Notice /> : <Faq />}
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(CS);
