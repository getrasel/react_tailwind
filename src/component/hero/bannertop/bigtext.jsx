import { BiSolidRightArrowCircle } from "react-icons/bi";
export default function Bigtext() {
  return (
    <>
      <div className="w-6xl  rounded-2xl  pr-[120px]  pl-8 pb-8 relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1761255241065-6f58ffa1cc8a?q=80&w=424&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')]">
        <div className="absolute w-full h-full top-0 left-0 backdrop-blur-xl"></div>
        <div className="flex justify-end flex-col h-full relative">
          <h1 className="text-5xl font-medium text-white">
            Find your perfect apartment
          </h1>
          <p className="text-white pt-6 pb-8">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem,
            nulla atque! Rem recusandae iure sint necessitatibus illo iusto
            omnis alias!
          </p>
          <a
            href="#"
            className="flex items-center text-white text-lg leading-none bg-emerald-900 w-fit py-0.5 px-0.5 rounded-full uppercase"
          >
            <BiSolidRightArrowCircle className="text-4xl" />
            <span className="px-5">Contact Now</span>
          </a>
        </div>
      </div>
    </>
  );
}
