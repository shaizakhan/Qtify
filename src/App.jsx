import  Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Card from "./components/Card/Card";
import { useEffect,useState } from "react";
import Grid from "@mui/material/Grid";
import TopAlbums from "./components/TopAlbums/TopAlbums";
import NewAlbums from "./components/NewAlbums/NewAlbums";
import Songs from "./components/Songs/Songs";
function App() {

 const [albums, setAlbums] = useState([]);

  useEffect(() => {
    fetch("https://qtify-backend.labs.crio.do/albums/top")
      .then((response) => response.json())
      .then((data) => {
        setAlbums(data);
      })
      .catch((error) => {
        console.log("Error fetching albums:", error);
      });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <TopAlbums />
      <NewAlbums />
      <Songs />
    </>
  );
}

export default App;