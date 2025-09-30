import { useContext } from "react";
import { AppContext } from "../App";
import { GlobProvider } from "../GlobContext";

export default function Home() {

  const {title, heading} = useContext(AppContext)
  const {x} = useContext(GlobProvider)

  return (
    <>
      <h1>{title}</h1>
      <p>{x}</p>
    </>
  );
}
