import Cardbox from "./cardbox";

export default function Bannerbottom(props) {
  return (
    <>
      <div className="flex gap-5 pt-5 heightcard">
        {props.cardbox.map((carditem, index) => {
          return (
            <Cardbox
              key={index}
              tag={carditem.tag}
              details={carditem.details}
              link={carditem.link}
              img={carditem.img}
            />
          );
        })}
      </div>
    </>
  );
}
