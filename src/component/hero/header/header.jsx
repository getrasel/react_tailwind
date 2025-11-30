import React from "react";
import Logo from "./navbar/logo";
import Nav from "./navbar/nav";
export default function Header() {
  return (
    <>
      <div className="flex justify-between items-center">
        <Logo />
        <Nav />
      </div>
    </>
  );
}
