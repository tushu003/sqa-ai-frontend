import React from "react";
import Services from "./_components/services";
import ProductOverview from "./_components/product-overview";
import HowItWork from "./_components/how-it-work";
import PowerFullFeature from "./_components/powerful-feature";
import TrustedByQa from "./_components/trusted-by-qa";
import ContactUs from "./_components/contact-us";
import Banner from "./_components/banner";

export default function HomePage() {
  return (
    <div className="">
      <Banner />
      <Services />
      <ProductOverview />
      <HowItWork />
      <PowerFullFeature />
      <TrustedByQa />
      <ContactUs />
    </div>
  );
}
