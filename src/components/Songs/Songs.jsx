
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./Songs.module.css";
import Card from "../Card/Card";
import Section from "../Section/Section";

function Songs() {
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    // Fetch songs
    fetch("https://qtify-backend.labs.crio.do/songs")
      .then((response) => response.json())
      .then((data) => {
        setSongs(Array.isArray(data) ? data : data.data || []);
      })
      .catch((error) =>
        console.log("Error fetching songs:", error)
      );

    // Fetch genres
    fetch("https://qtify-backend.labs.crio.do/genres")
      .then((response) => response.json())
      .then((data) => {
        setGenres(Array.isArray(data) ? data : data.data || []);
      })
      .catch((error) =>
        console.log("Error fetching genres:", error)
      );
  }, []);

  // Handle tab change
  const handleGenreChange = (event, newValue) => {
    setSelectedGenre(newValue);
  };

  // Filter songs based on selected genre
  const filteredSongs =
    selectedGenre === "all"
      ? songs
      : songs.filter(
          (song) => song.genre?.key === selectedGenre
        );

  return (
    <Section title="Songs" showAll={false}>
      <div className={styles.songsSection}>
        <Tabs
  value={selectedGenre}
  onChange={handleGenreChange}
  className={styles.tabs}
  variant="scrollable"
  scrollButtons={false}
  TabIndicatorProps={{
    style: {
      backgroundColor: "#34C94B",
      height: "3px",
    },
  }}
>
  <Tab
    label="All"
    value="all"
    className={styles.tab}
  />

  {genres
    .filter((genre) => genre.key !== "all")
    .map((genre) => (
      <Tab
        key={genre.key}
        label={genre.label}
        value={genre.key}
        className={styles.tab}
      />
    ))}
</Tabs>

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
          {filteredSongs.map((song) => (
            <SwiperSlide key={song.id}>
              <Card
                image={song.image}
                likes={song.likes}
                title={song.title}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Section>
  );
}

export default Songs;
