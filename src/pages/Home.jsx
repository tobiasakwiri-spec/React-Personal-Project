export default function Home({ storeInfo }) {
  return (
    <main className="home-hero">
        <div className="hero-content">
      <h1>Welcome to {storeInfo?.name || 'Our Coffee Shop'}</h1>
      <p>{storeInfo?.description || 'Discover our selection of premium coffee products.'}</p>
    </div>
    </main>
  );
}