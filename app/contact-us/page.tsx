import React from "react";
import Heading from "./Heading";
import Information from "./Information";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CF Architects | Contact us",
  description:
    "Have an introductory meeting with us, tell us your needs and desires. Let us make your dream a reality.",
  openGraph: {
    title: "CF Architects | Contact us",
    description:
      "Have an introductory meeting with us, tell us your needs and desires. Let us make your dream a reality.",
  },
};

export default function Page() {
  return (
    <>
      <Heading />
      <Information />
    </>
  );
}
