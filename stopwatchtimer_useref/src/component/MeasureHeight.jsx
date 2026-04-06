
import React from 'react'
import { useLayoutEffect, useEffect, useRef, useState } from "react";

const MeasureHeight = () => {

     const boxRef = useRef(null);
  const [heightLayout, setHeightLayout] = useState(0);
  const [heightEffect, setHeightEffect] = useState(0);

  // useLayoutEffect → reads height before browser paints
  useLayoutEffect(() => {
    setHeightLayout(boxRef.current.clientHeight);
  }, []);

  // useEffect → reads height after paint
  useEffect(() => {
    setHeightEffect(boxRef.current.clientHeight);
  }, []);
  return (
    <div>
       

  
      <div
        ref={boxRef}
        style={{
          width: "200px",
          padding: "20px",
          background: "lightblue",
          marginBottom: "20px"
        }}
      >
        This is a box with dynamic content.
      </div>

      <p><b>Height using useLayoutEffect:</b> {heightLayout}px</p>
      <p><b>Height using useEffect:</b> {heightEffect}px</p>
    </div>
  );
}
        
    

export default MeasureHeight