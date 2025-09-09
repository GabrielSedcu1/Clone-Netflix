import React, { useEffect, useState } from "react";
import Tmdb from "./Tmdb";
import './App.css';
import MovieRow from "./components/MovieRow";
import FeaturedMovie from './components/FeaturedMovie';

function App() {
  const [movieList, setMovieList] = useState([]);

  useEffect(() => {
    const loadAll = async () => {
      // Pegando a lista TOTAL
      let list = await Tmdb.getHomeList();
      setMovieList(list);
      console.log(list);

      // Pegando o Featured
      let featuredData = await Tmdb.getMovieInfo(436270, "movie");
      console.log(featuredData);
    };

    loadAll();
  }, []);

  return (
    <div className="page">

      <FeaturedMovie />
      
      <section className="lists">
        {movieList.map((item, key) => (
          <MovieRow key={key} title={item.title} items={item.items} />
        ))}
      </section>
    </div>
  );
}

export default App;