import React from "react";
import Header from "./header/header";
import Bannertop from "./bannertop/bannertop";
import Bannerbottom from "./bannerbottom/bannerbottom";

export default function Hero(props) {
  return (
    <>
      <div className="px-5 py-5 w-full h-full bg-emerald-100 rounded-4xl">
        <Header />
        <Bannertop />
        <Bannerbottom cardbox={props.cardbox} />
      </div>
    </>
  );
}
