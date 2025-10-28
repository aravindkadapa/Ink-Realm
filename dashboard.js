import { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
} from 'firebase/firestore';
import styles from '../styles/Dashboard.module.css';

export default function Dashboard() {
  const [novels, setNovels] = useState([]);
  const [newNovel, setNewNovel] = useState({ title: '', genre: '', cover: '', description: '' });
  const [selectedNovelId, setSelectedNovelId] = useState('');
  const [newChapter, setNewChapter] = useState({ title: '', content: '' });

  const authorEmail = 'test@inkrealm.com'; // Replace with actual auth context

  useEffect(() => {
    const fetchNovels = async () => {
      const q = query(collection(db, 'novels'), where('author', '==', authorEmail));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNovels(data);
    };
    fetchNovels();
  }, []);

  const handleAddNovel = async () => {
    await addDoc(collection(db, 'novels'), {
      ...newNovel,
      author: authorEmail,
      createdAt: new Date().toISOString(),
    });
    setNewNovel({ title: '', genre: '', cover: '', description: '' });
  };

  const handleAddChapter = async () => {
    if (!selectedNovelId) return;
    const chaptersRef = collection(db, 'novels', selectedNovelId, 'chapters');
    await addDoc(chaptersRef, {
      ...newChapter,
      createdAt: new Date().toISOString(),
    });
    setNewChapter({ title: '', content: '' });
  };

  return (
    <main className={styles.dashboard}>
      <h1>Author Dashboard</h1>

      {/* Add New Novel */}
      <section className={styles.section}>
        <h2>Add New Novel</h2>
        <input placeholder="Title" value={newNovel.title} onChange={e => setNewNovel({ ...newNovel, title: e.target.value })} />
        <input placeholder="Genre" value={newNovel.genre} onChange={e => setNewNovel({ ...newNovel, genre: e.target.value })} />
        <input placeholder="Cover URL" value={newNovel.cover} onChange={e => setNewNovel({ ...newNovel, cover: e.target.value })} />
        <textarea placeholder="Description" value={newNovel.description} onChange={e => setNewNovel({ ...newNovel, description: e.target.value })} />
        <button onClick={handleAddNovel}>Publish Novel</button>
      </section>

      {/* Add Chapter */}
      <section className={styles.section}>
        <h2>Add Chapter</h2>
        <select value={selectedNovelId} onChange={e => setSelectedNovelId(e.target.value)}>
          <option value="">Select a novel</option>
          {novels.map(novel => (
            <option key={novel.id} value={novel.id}>{novel.title}</option>
          ))}
        </select>
        <input placeholder="Chapter Title" value={newChapter.title} onChange={e => setNewChapter({ ...newChapter, title: e.target.value })} />
        <textarea placeholder="Chapter Content" value={newChapter.content} onChange={e => setNewChapter({ ...newChapter, content: e.target.value })} />
        <button onClick={handleAddChapter}>Upload Chapter</button>
      </section>

      {/* List of Novels */}
      <section className={styles.section}>
        <h2>Your Novels</h2>
        <ul>
          {novels.map(novel => (
            <li key={novel.id}>
              <strong>{novel.title}</strong> — {novel.genre}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
