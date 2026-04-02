import React from "react";

function BasicFigure({ imageSourceURL, imageCaption, removecard }) {
  return (
    <div>
      <img src={imageSourceURL} alt={imageCaption} />
      <p>{imageCaption}</p>
      <button onClick={removecard}>X</button>
    </div>
  );
}

export default BasicFigure;