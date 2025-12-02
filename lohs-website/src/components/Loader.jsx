import React from "react"

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader">
        <div className="smile-loader">
          <div className="smile-loader-face">
            <div className="smile-loader-eyes">
              <div className="smile-loader-eye"></div>
              <div className="smile-loader-eye"></div>
            </div>
            <div className="smile-loader-mouth"></div>
          </div>
        </div>
        <div className="loader-text">LOHS</div>
      </div>
    </div>
  )
}

export default Loader
