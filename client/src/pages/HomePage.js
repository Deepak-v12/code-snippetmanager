import React from 'react';
import SnippetManager from '../components/snippetManager';

const HomePage = () => {
  return (
    <>
      <header>Code Snippet Manager</header>

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <img src={process.env.PUBLIC_URL + '/banner.png'} alt="Banner" style={{ width: '90%', maxWidth: '900px', borderRadius: '10px' }} />
      </div>

      <div className="banner">Save and Search Your Code Snippets Easily!</div>

      <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', marginBottom: '2rem', gap: '1rem' }}>
        <img src={process.env.PUBLIC_URL + '/feature1.png'} alt="Feature 1" style={{ width: '250px', borderRadius: '10px' }} />
        <img src={process.env.PUBLIC_URL + '/feature2.png'} alt="Feature 2" style={{ width: '250px', borderRadius: '10px' }} />
        <img src={process.env.PUBLIC_URL + '/feature3.png'} alt="Feature 3" style={{ width: '250px', borderRadius: '10px' }} />
      </div>

      <SnippetManager />
    </>
  );
};

export default HomePage;
