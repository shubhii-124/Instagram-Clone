import React, { useEffect, useState, useRef } from "react";

export default function ProfilePic({ changeprofile }) {
  const hiddenFileInput = useRef(null);
  const [image, setImage] = useState("");
  const [url, setUrl] = useState("");

  const postDetails = () => {
    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", "insta-clone");
    data.append("cloud_name", "cantacloud2");

    fetch("https://api.cloudinary.com/v1_1/cantacloud2/image/upload", {
      method: "post",
      body: data,
    })
      .then((res) => res.json())
      .then((data) => setUrl(data.url))
      .catch((err) => console.log(err));
  };

  const postPic = () => {
    fetch("http://localhost:5000/uploadProfilePic", {
      method: "put",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("jwt"),
      },
      body: JSON.stringify({ pic: url }),
    })
      .then((res) => res.json())
      .then(() => {
        changeprofile();
        window.location.reload();
      })
      .catch((err) => console.log(err));
  };

  const handleClick = () => hiddenFileInput.current.click();

  useEffect(() => {
    if (image) postDetails();
  }, [image]);

  useEffect(() => {
    if (url) postPic();
  }, [url]);

  return (
    <div className="profilePic darkBg">
      <div className="changePic centered">
        <h2>Change Profile Photo</h2>

        <button onClick={handleClick} style={{ color: "#1EA1F7" }}>
          Upload Photo
        </button>

        <input
          type="file"
          ref={hiddenFileInput}
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button onClick={changeprofile}>Cancel</button>
      </div>
    </div>
  );
}
