import React from "react";
import HeroBanner from "../components/HeroBanner";
import Brands from "../components/Brands";
import NewArrival from "../components/NewArrival";
import TopSelling from "../components/TopSelling";
import PartyDress from "../components/PartyDress";

const Home = () => {
  return (
    <>
      <HeroBanner />
      <Brands />
      <NewArrival />
      <TopSelling />
      <PartyDress />
    </>
  );
};

export default Home;
