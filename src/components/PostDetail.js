import React from "react";

export default function PostDetail({ item, toggleDetails }) {
  return (
    <div className="post-detail">
      <button onClick={toggleDetails}>Close</button>
      <img src={item.photo} alt="" />
      <p>{item.body}</p>
    </div>
  );
}
