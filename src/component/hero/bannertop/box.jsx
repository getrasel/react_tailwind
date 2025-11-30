const box = [
  { title: "200+", detail: "Feedback" },
  { title: "50+", detail: "Rooms" },
];
export default function Box() {
  return (
    <>
      <div className="flex flex-col gap-5">
        {box.map((boxcontent, index) => {
          return (
            <div
              key={index}
              className="w-[160px] flex-1 bg-emerald-600 rounded-2xl text-center flex justify-center flex-col gap-1"
            >
              <h2 className="text-white text-4xl font-medium">
                {boxcontent.title}
              </h2>
              <h4 className="text-white text-2xl">{boxcontent.detail}</h4>
            </div>
          );
        })}
      </div>
    </>
  );
}
