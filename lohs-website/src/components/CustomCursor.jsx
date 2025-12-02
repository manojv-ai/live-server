import React, { useEffect, useRef } from "react"

const CustomCursor = () => {
  const cursorRef = useRef(null)
  
  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }
    
    document.addEventListener("mousemove", moveCursor)
    
    return () => {
      document.removeEventListener("mousemove", moveCursor)
    }        
  }, [])
  
  return <div className="custom-cursor" ref={cursorRef}>😊</div>
}

export default CustomCursor
