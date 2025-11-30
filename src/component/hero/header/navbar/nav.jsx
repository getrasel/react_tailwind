const navbar = [
  { menu: "Home" },
  { menu: "Gallery" },
  { menu: "Services" },
  { menu: "About" },
  { menu: "Contact" },
];
export default function Nav() {
  return (
    <>
      <div>
        <ul className="flex gap-8">
          {navbar.map((navitem, index) => {
            return (
              <li key={index}>
                <a href="#" className=" uppercase">
                  {navitem.menu}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
