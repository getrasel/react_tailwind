import { TfiArrowTopRight } from "react-icons/tfi";
import { BiSolidRightTopArrowCircle } from "react-icons/bi";
export default function Heroprofile() {
  return (
    <>
      <div className="w-sm bg-emerald-400 rounded-2xl overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1627729205753-52d2ddeefce1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="h-80 w-full object-cover object-top"
        />

        <a href="#" className="absolute bottom-2.5 right-2.5 z-10 ">
          <BiSolidRightTopArrowCircle className="text-4xl text-white" />
        </a>
      </div>
    </>
  );
}
