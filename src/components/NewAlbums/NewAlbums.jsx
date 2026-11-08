
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import styles from "./NewAlbums.module.css";
import Card from "../Card/Card";

function NewAlbums() {
  const [albums, setAlbums] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("https://qtify-backend.labs.crio.do/albums/new")
      .then((response) => response.json())
      .then((data) => setAlbums(data))
      .catch((error) =>
        console.log("Error fetching new albums:", error)
      );
  }, []);

  return (
    <div className={styles.NewAlbums}>
      <div className={styles.header}>
        <h2>New Albums</h2>

        <button onClick={() => setShowAll(!showAll)}>
          {showAll ? "Collapse" : "Show all"}
        </button>
      </div>

      {showAll ? (
        <div className={styles.albumGrid}>
          {albums.map((album) => (
            <Card
              key={album.id}
              image={album.image}
              follows={album.follows}
              title={album.title}
            />
          ))}
        </div>
      ) : (
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={7}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            480: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 5,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 7,
              spaceBetween: 20,
            },
          }}
        >
          {albums.map((album) => (
            <SwiperSlide key={album.id}>
              <Card
                image={album.image}
                follows={album.follows}
                title={album.title}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
}

export default NewAlbums;
