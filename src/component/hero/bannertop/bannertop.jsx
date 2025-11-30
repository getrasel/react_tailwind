import React from "react";
import Bigtext from "./bigtext";
import Heroprofile from "./heroprofile";
import Box from "./box";

export default function Bannertop() {
  return (
    <>
      <div className="flex gap-5 pt-3">
        <Bigtext />
        <Heroprofile />
        <Box />
      </div>
    </>
  );
}
