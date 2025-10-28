import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  const genres = ['Fantasy', 'Romance', 'Sci-Fi', 'Mystery', 'Action', 'Drama'];
  const featuredNovels = [
    { title: 'The Ether Chronicles', author: 'A. Lumen', cover: '/covers/ether.jpg' },
    { title: 'Crimson Pact', author: 'R. Vale', cover: '/covers/crimson.jpg' },
    { title: 'Starlight Requiem', author: 'M. Orion', cover: '/covers/starlight.jpg' },
  ];

  return (
    <>
      <Head>
        <title>InkRealm | Discover Your Next Favorite Story</title>
        <meta name="description" content="InkRealm is your gateway to immersive webnovels. Read, write, and thrive." />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1>Welcome to <span className={styles.brand}>InkRealm</span></h1>
          <p>Where stories come alive. Dive into a world of imagination.</p>
          <div className={styles.ctaButtons}>
            <Link href="/browse"><button>Start Reading</button></Link>
            <Link href="/write"><button className={styles.secondary}>Become a Writer</button></Link>
          </div>
        </section>

        {/* Genre Tiles */}
        <section className={styles.genres}>
          <h2>Explore by Genre</h2>
          <div className={styles.genreGrid}>
            {genres.map((genre) => (
              <Link key={genre} href={`/genre/${genre.toLowerCase()}`}>
                <div className={styles.genreTile}>{genre}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Novels */}
        <section className={styles.featured}>
          <h2>Featured Novels</h2>
          <div className={styles.carousel}>
            {featuredNovels.map((novel, index) => (
              <div key={index} className={styles.novelCard}>
                <Image src={novel.cover} alt={novel.title} width={150} height={220} />
                <h3>{novel.title}</h3>
                <p>by {novel.author}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
