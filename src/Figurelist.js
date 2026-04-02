import React, { useState } from "react";
import BasicFigure from "./BasicFigure";
import styles from "./Figurelist.module.css";

function Figurelist() {
  const [imageSourceURL, setimageSourceURL] = useState('');
  const [imageCaption, setimageCaption] = useState('');
  const [cardList, setcardList] = useState([]);

  const addCardToList = () => {
    if (imageSourceURL.trim() === '' || imageCaption.trim() === '') return;

    const newCard = {
      id: Date.now(),
      imageSourceURL,
      imageCaption
    };

    setcardList([...cardList, newCard]);
    setimageCaption('');
    setimageSourceURL('');
  };

  const removeCardFromList = (index) => {
    const newCardList = cardList.filter((_, i) => i !== index);
    setcardList(newCardList);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Image URL"
        value={imageSourceURL}
        onChange={(e) => setimageSourceURL(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image Caption"
        value={imageCaption}
        onChange={(e) => setimageCaption(e.target.value)}
      />

      <button onClick={addCardToList}>
        Add Image and Caption
      </button>

      <br />


      <div className={styles.cardContainer}>
        {cardList.map((card, index) => (
            <BasicFigure
            key={card.id}
            imageSourceURL={card.imageSourceURL}
            imageCaption={card.imageCaption}
            removecard={() => removeCardFromList(index)}
            />
        ))}
      </div>
    </div>
  );
}

export default Figurelist;