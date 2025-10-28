import { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import styles from '../styles/Writers.module.css';

export default function Writers() {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    cover: '',
    description: '',
    author: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    const { title, genre, cover, description, author } = formData;
    if (!title || !genre || !cover || !description || !author) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      await addDoc(collection(db, 'novels'), {
        ...formData,
        createdAt: new Date().toISOString(),
      });
      setSuccess('Novel submitted successfully!');
      setFormData({ title: '', genre: '', cover: '', description: '', author: '' });
    } catch (err) {
      setError('Submission failed. Please try again.');
    }
  };

  return (
    <main className={styles.portal}>
      <h1>InkRealm Writer Portal</h1>
      <p>Submit your novel and share your story with the world.</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          name="title"
          placeholder="Novel Title"
          value={formData.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={formData.genre}
          onChange={handleChange}
        />
        <input
          type="text"
          name="cover"
          placeholder="Cover Image URL"
          value={formData.cover}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Short Description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={formData.author}
          onChange={handleChange}
        />

        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        <button type="submit">Submit Novel</button>
      </form>
    </main>
  );
}
