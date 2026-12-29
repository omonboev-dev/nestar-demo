//bu Faylda Global integration amalga oshiriladi
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  console.log("App COPONENT - PAGER ROUTER");
  return <Component {...pageProps} />;
}
