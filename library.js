import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import styles from '../styles/Library.module.css';

export default function Library() {
  const [novels, setNovels] = useState([]);
  const [genreFilter, setGenreFilter] = useState('All');
  const genres = ['All', 'Fantasy', 'Romance', 'Sci-Fi', 'Mystery', 'Action', 'Drama'];

  useEffect(() => {
    const fetchNovels = async () => {
      const novelsRef = collection(db, 'novels');
      const q = genreFilter === 'All'
        ? query(novelsRef)
        : query(novelsRef, where('genre', '==', genreFilter));

      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNovels(data);
    };

    fetchNovels();
  }, [genreFilter]);

  return (
    <main className={styles.library}>
      <h1>InkRealm Library</h1>
      <p>Browse immersive webnovels by genre</p>

      {/* Genre Filter */}
      <div className={styles.genreFilter}>
        {genres.map((genre) => (
          <button
            key={genre}
            className={genreFilter === genre ? styles.active : ''}
            onClick={() => setGenreFilter(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Novel Grid */}
      <div className={styles.novelGrid}>
        {novels.length === 0 ? (
          <p>No novels found in this genre.</p>
        ) : (
          novels.map((novel) => (
            <div key={novel.id} className={styles.novelCard}>
              <img src={novel.cover} alt={novel.title} />
              <h3>{novel.title}</h3>
              <p>by {novel.author}</p>
              <span className={styles.genreTag}>{novel.genre}</span>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
