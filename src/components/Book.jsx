import React, { useEffect, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import storyFrontPage from "../../public/images/front.png";
import "./Book.css";

function Book() {
  const [story, setStory] = useState([]);

  const fetchStory = async () => {
    const request = await fetch("http://localhost:3000/story");
    const data = await request.json();
    setStory(data);
  };

  useEffect(() => {
    fetchStory();
  }, []);

  return (
    <HTMLFlipBook
      width={500}
      height={500}
      maxShadowOpacity={0.5}
      drawShadow={true}
      showCover={true}
      size="fixed"
    >
      <div className="page">
        <img src={storyFrontPage} alt="" />
      </div>
      {story.map((item, index) => {
        return (
          <div className="story" key={index}>
            <img src={item.image} alt="" />
            <div className="story-content">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        );
      })}
    </HTMLFlipBook>
  );
}

export default Book;
