import React, { useState } from "react";
import { motion } from "framer-motion";

const movies = [
  { id: 1, title: "Deadpool ve Wolverine", rating: 8.1, category: "Action", img: "https://cdn.marvel.com/content/1x/deadpool-and-wolverine-home-ent-article-card.jpg", summary: "Mercenary Deadpool teams up with Wolverine in a multiverse adventure.", trailer: "https://www.youtube.com/watch?v=uJMCNJP2ipI" },
  { id: 2, title: "Joker: İkili Delilik", rating: 6.5, category: "Drama", img: "https://deadline.com/wp-content/uploads/2024/04/The-Joker_987b23.jpg", summary: "Arthur Fleck's chaotic life turns into a musical madness.", trailer: "https://www.youtube.com/watch?v=_OKAwz2MsJs" },
  { id: 3, title: "Venom: Son Dans", rating: 7.2, category: "Action", img: "https://i.ebayimg.com/00/s/OTAwWDE2MDA=/z/L5UAAOSw4vhm6viT/$_57.JPG?set_id=880000500F", summary: "Eddie and Venom's final battle against cosmic threats.", trailer: "https://www.youtube.com/watch?v=__2bjWbetsA" },
  { id: 4, title: "Gladyatör II", rating: 8.0, category: "Action", img: "https://deadline.com/wp-content/uploads/2024/07/Gladiator-II.jpg", summary: "Lucius enters the Colosseum to avenge his family.", trailer: "https://www.youtube.com/watch?v=4rgYUipGJNo" },
  { id: 5, title: "Terrifier 3", rating: 7.3, category: "Horror", img: "https://preview.redd.it/terrifier-3-christmas-theatrical-rerelease-poster-v0-vrh10lm0hn4e1.jpeg?width=1080&crop=smart&auto=webp&s=da19fae0cf24ec5bdbebd331d3ceddd38a34adab", summary: "Art the Clown returns for a Christmas bloodbath.", trailer: "https://www.youtube.com/watch?v=zaPcin5knJk" },
  { id: 6, title: "Gülümse 2", rating: 6.8, category: "Horror", img: "https://resizing.flixster.com/3Kplnsc95Jm_zLmTogDUdtHDF5I=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p27045029_v_h9_af.jpg", summary: "Pop star Skye faces the smiling curse on tour.", trailer: "https://www.youtube.com/watch?v=0HY6QFlBzUY" },
  { id: 7, title: "Madde", rating: 7.9, category: "Horror", img: "https://i.ebayimg.com/00/s/OTAwWDE2MDA=/z/5S0AAOSwBXRnzPLV/$_57.JPG?set_id=880000500F", summary: "An aging actress uses a substance for youth, with horrific results.", trailer: "https://www.youtube.com/watch?v=LNlrGhBpYjc" },
  { id: 8, title: "Böcek Suyu Böcek Suyu", rating: 7.4, category: "Comedy", img: "https://4kwallpapers.com/images/wallpapers/beetlejuice-2880x1800-17619.jpg", summary: "The Deetz family reunites with Beetlejuice in the afterlife.", trailer: "https://www.youtube.com/watch?v=CoZqL9N6Rx4" },
  { id: 9, title: "Yıldızlararası", rating: 8.6, category: "Sci-Fi", img: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", summary: "Astronauts search for a new home for humanity.", trailer: "https://www.youtube.com/watch?v=2LqzF5WauAw" },
  
];

const categories = ["All", "Action", "Horror", "Sci-Fi", "Drama", "Comedy"];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const filteredMovies = movies.filter(movie => 
    (selectedCategory === "All" || movie.category === selectedCategory) &&
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (movie) => setSelectedMovie(movie);
  const closeModal = () => setSelectedMovie(null);

  return (
    <div style={{ background: "linear-gradient(to bottom, #000, #141414)", color: "white", minHeight: "100vh" }}>
      <header style={{ padding: "20px 4%", background: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#e50914", fontSize: "40px", fontWeight: "900", margin: 0 }}>
          FILMFIX
        </h1>
        <input
          type="text"
          placeholder="Film ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "10px 20px", border: "none", borderRadius: "20px", width: "300px", background: "#333", color: "white", fontSize: "16px" }}
        />
      </header>

      <div style={{ display: "flex", padding: "20px 4%" }}>
        <aside style={{ width: "200px", marginRight: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <h3 style={{ margin: 0, color: "#e50914" }}>Kategoriler</h3>
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{ padding: "10px", background: selectedCategory === cat ? "#e50914" : "#333", border: "none", borderRadius: "8px", color: "white", cursor: "pointer", fontSize: "14px" }}
              whileHover={{ backgroundColor: selectedCategory === cat ? "#c40810" : "#444" }}
              transition={{ duration: 0.3 }}
            >
              {cat}
            </motion.button>
          ))}
        </aside>

        <main style={{ flex: 1 }}>
          <h2 style={{ fontSize: "28px", marginBottom: "20px", color: "#e50914" }}>
            {selectedCategory} Filmleri ({filteredMovies.length})
          </h2>
          <motion.div 
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filteredMovies.map((movie, index) => (
              <motion.div
                key={movie.id}
                style={{ cursor: "pointer", borderRadius: "12px", overflow: "hidden", background: "#222" }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(232,9,20,0.5)" }}
                onClick={() => openModal(movie)}
              >
                <div style={{ position: "relative" }}>
                  <motion.img
                    src={movie.img}
                    alt={movie.title}
                    style={{ width: "100%", height: "300px", objectFit: "cover" }}
                    whileHover={{ scale: 1.02 }}
                    onError={(e) => { e.target.src = "https://via.placeholder.com/200x300/333/fff?text=No+Poster"; }}
                  />
                  <div style={{ position: "absolute", bottom: "10px", left: "10px", right: "10px", background: "rgba(0,0,0,0.7)", padding: "5px", borderRadius: "5px", textAlign: "center" }}>
                    <span style={{ fontWeight: "bold" }}>⭐ {movie.rating}</span>
                  </div>
                </div>
                <p style={{ padding: "10px", margin: 0, fontSize: "14px", fontWeight: "600" }}>
                  {movie.title}
                </p>
                <small style={{ padding: "0 10px 10px", color: "#aaa", display: "block" }}>{movie.category}</small>
              </motion.div>
            ))}
          </motion.div>
        </main>
      </div>

      {selectedMovie && (
        <motion.div 
          style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.9)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={closeModal}
        >
          <motion.div 
            style={{ background: "#000", padding: "20px", borderRadius: "12px", maxWidth: "600px", maxHeight: "80vh", overflowY: "auto", color: "white", position: "relative" }}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={closeModal} style={{ position: "absolute", top: "10px", right: "10px", background: "none", border: "none", color: "white", fontSize: "24px", cursor: "pointer" }}>×</button>
            <img src={selectedMovie.img} alt={selectedMovie.title} style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "8px", marginBottom: "20px" }} />
            <h2 style={{ color: "#e50914", marginBottom: "10px" }}>{selectedMovie.title}</h2>
            <p style={{ color: "#aaa", marginBottom: "10px" }}>⭐ {selectedMovie.rating} | {selectedMovie.category}</p>
            <p>{selectedMovie.summary}</p>
            <motion.button 
              onClick={() => window.open(selectedMovie.trailer, "_blank")}
              style={{ marginTop: "10px", padding: "10px 20px", background: "#e50914", border: "none", borderRadius: "5px", color: "white", cursor: "pointer" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Trailer İzle
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      <footer style={{ textAlign: "center", padding: "20px", color: "#aaa", borderTop: "1px solid #333" }}>
        Made with ❤️ in React | Portfolio Project 2025
      </footer>
    </div>
  );
}

export default App;