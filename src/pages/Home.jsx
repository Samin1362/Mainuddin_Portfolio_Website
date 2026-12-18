import React from "react";
import Hero from "../components/home/Hero";
import Numbers from "../components/home/Numbers";
import Statement from "../components/home/Statement";
import Instructor from "../components/home/Instructor";
import TeachingCards from "../components/home/TeachingCards";
import AboutMe from "../components/home/AboutMe";
import HomeGallery from "../components/home/HomeGallery";
import Chronicle from "../components/home/Chronicle";
import ClosingCta from "../components/home/ClosingCta";

const Home = () => (
  <>
    <Hero />
    <Numbers />
    <Statement />
    <Instructor />
    <TeachingCards />
    <AboutMe />
    <HomeGallery />
    <Chronicle />
    <ClosingCta />
  </>
);

export default Home;
