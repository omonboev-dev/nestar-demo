import { useMemo } from "react";
import { useRouter } from "next/router";
import { Stack } from "@mui/material";
import Head from "next/head";
import Top from "../Top";
import Footer from "../Footer";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const withLayoutBasic = (Component: any) => {
  return (props: any) => {
    const router = useRouter();
    const device = useDeviceDetect();

    if (device === "mobile") {
      const header = useMemo(() => {
        switch (router.pathname) {
          case "/property":
            return {
              title: "Property Search",
              desc: "We are glad to see you again!",
              bgImage: "/img/banner/properties.png",
            };
          case "/agent":
            return {
              title: "Agents",
              desc: "Home / For Rent",
              bgImage: "/img/banner/agents.webp",
            };
          case "/community":
            return {
              title: "Community",
              desc: "Home / For Rent",
              bgImage: "/img/banner/header2.svg",
            };
          case "/cs":
            return {
              title: "CS",
              desc: "We are glad to see you again!",
              bgImage: "/img/banner/header2.svg",
            };
          default:
            return {
              title: "Search",
              desc: "We are glad to see you again!",
              bgImage: "/img/banner/properties.png",
            };
        }
      }, [router.pathname]);
      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="mobile-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack
              className={"header-basic"}
              style={{ backgroundImage: `url(${header.bgImage})` }}
            >
              <Stack className={"container"}>
                <strong>{header.title}</strong>
                <span>{header.desc}</span>
              </Stack>
            </Stack>

            <Stack id={"main"}>
              <Component {...props} />
            </Stack>

            <Stack id={"footer"}>
              <Footer />
            </Stack>
          </Stack>
        </>
      );
    } else {
      // Banner rasmi va yozuvlari sahifa manziliga qarab tanlanadi
      const header = useMemo(() => {
        switch (router.pathname) {
          case "/property":
            return {
              title: "Property Search",
              desc: "We are glad to see you again!",
              bgImage: "/img/banner/properties.png",
            };
          case "/agent":
            return {
              title: "Agents",
              desc: "Home / For Rent",
              bgImage: "/img/banner/agents.webp",
            };
          case "/community":
            return {
              title: "Community",
              desc: "Home / For Rent",
              bgImage: "/img/banner/header2.svg",
            };
          case "/cs":
            return {
              title: "CS",
              desc: "We are glad to see you again!",
              bgImage: "/img/banner/header2.svg",
            };
          default:
            return {
              title: "Search",
              desc: "We are glad to see you again!",
              bgImage: "/img/banner/properties.png",
            };
        }
      }, [router.pathname]);

      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="pc-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack
              className={"header-basic"}
              style={{ backgroundImage: `url(${header.bgImage})` }}
            >
              <Stack className={"container"}>
                <strong>{header.title}</strong>
                <span>{header.desc}</span>
              </Stack>
            </Stack>

            <Stack id={"main"}>
              <Component {...props} />
            </Stack>

            <Stack id={"footer"}>
              <Footer />
            </Stack>
          </Stack>
        </>
      );
    }
  };
};

export default withLayoutBasic;
