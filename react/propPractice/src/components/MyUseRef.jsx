import React, { useRef } from 'react'

const MyUseRef = () => {
  const title = useRef();
  const scrollDown = useRef();

  const refEg = () => {
    title.current.focus();
  }

  return (
    <>
      <input type='text' ref={title} />
      <button onClick={refEg}>Click</button>

      <br />
      <button onClick={() => { scrollDown.current?.scrollIntoView({ behavior: "smooth" }) }}>Go to Title</button>

      <div style={{ height: "100vh", backgroundColor: "red" }}></div>
      <div style={{ height: "100vh", backgroundColor: "green" }}></div>
      <div style={{ height: "100vh", backgroundColor: "blue" }}></div>
      <div style={{ height: "100vh", backgroundColor: "black" }}></div>
      <div style={{ height: "100vh", backgroundColor: "yellow" }}></div>

      <h1 ref={scrollDown}>Hello World!</h1>
    </>
  )
}

export default MyUseRef