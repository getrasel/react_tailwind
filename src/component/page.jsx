import React from "react";
import Hero from "./hero/hero";

export default function Page(props) {
  return (
    <div>
      <img
        src="https://plus.unsplash.com/premium_photo-1675616575218-6457c9eb95be?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="absolute -z-10 w-full h-full object-cover top-0 left-0"
      />
      <div className="bg-emerald-950 h-screen w-full absolute opacity-50 top-0 left-0"></div>
      <div className="px-42 py-10 h-screen relative">
        <Hero cardbox={props.cardbox} />
      </div>
    </div>
  );
}
