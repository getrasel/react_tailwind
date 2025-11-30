import Page from "./component/page";
const cardbox = [
  {
    tag: "1",
    details:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    link: "drowing room",
    img: "https://plus.unsplash.com/premium_photo-1684175656154-ac52b3cc2c60?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    tag: "2",
    details: "Lorem Ipsum has been the industry's standard dummy text ever.",
    link: "living room",
    img: "https://plus.unsplash.com/premium_photo-1661964060727-8d43315efc90?q=80&w=933&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    tag: "3",
    details: "There are many variations of passages of Lorem Ipsum available.",
    link: "kitchen room",
    img: "https://plus.unsplash.com/premium_photo-1661918785233-f8d5c8d0f03b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    tag: "4",
    details: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
    link: "belkoni",
    img: "https://plus.unsplash.com/premium_photo-1661913145853-b6bb810d26e8?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];
function App() {
  return (
    <>
      <Page cardbox={cardbox} />
    </>
  );
}

export default App;
