import React from "react";
import RescuedPetsSection from "../components/RescuedPetsSection";
import QuickLinks from "../components/QuickLinks";


function RescuedPetsPage() {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "30px 0" }}>Rescued Pets</h1>
      <RescuedPetsSection showButton={false} limit={100} title="All Rescued Pets"/>
      <QuickLinks/>
    </div>
  );
}

export default RescuedPetsPage;
