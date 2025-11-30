import { BiSolidRightTopArrowCircle } from "react-icons/bi";

export default function Cardbox(props) {
  return (
    <>
      <div
        className="flex-1 w-full h-full rounded-2xl bg-cover overflow-hidden relative"
        style={{
          backgroundImage: `url(${props.img})`,
        }}
      >
        <div className="h-full w-full absolute cardbg"></div>
        <div className=" flex flex-col justify-between h-full  p-3 relative">
          <span className="rounded-full bg-white text-emerald-900 w-8 h-8 text-center leading-[30px] font-medium">
            {props.tag}
          </span>
          <div className="flex gap-2 flex-col text-white">
            <p>{props.details}</p>
            <a href="#" className="relative flex items-center justify-between">
              <p className="text-md bg-emerald-600 w-fit py-1 px-4 rounded-full uppercase">
                {props.link}
              </p>
              <BiSolidRightTopArrowCircle className="text-4xl text-white" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
