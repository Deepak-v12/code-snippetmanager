import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SnippetManager = () => {
  const [snippets, setSnippets] = useState([]);
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [tag, setTag] = useState('All');
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState('All');

  useEffect(() => {
    fetchSnippets();
  }, []);

  const fetchSnippets = async () => {
    try {
      const response = await axios.get('/api/snippets');
      setSnippets(response.data);
    } catch (error) {
      console.error('Error fetching snippets:', error);
    }
  };

  const handleAddSnippet = async (e) => {
    e.preventDefault();
    if (title && code && tag && tag !== 'All') {
      try {
        const newSnippet = { title, code, language: tag, tags: [tag] };
        await axios.post('/api/snippets', newSnippet);
        fetchSnippets(); // Refetch snippets after adding a new one
        setTitle('');
        setCode('');
        setTag('All');
      } catch (error) {
        console.error('Error adding snippet:', error);
      }
    } else {
      alert('Please fill in all fields and select a tag.');
    }
  };

  const handleDeleteSnippet = async (id) => {
    try {
      await axios.delete(`/api/snippets/${id}`);
      fetchSnippets(); // Refetch snippets after deleting one
    } catch (error) {
      console.error('Error deleting snippet:', error);
    }
  };

  const filteredSnippets = snippets.filter(snippet => {
    const matchTitle = snippet.title.toLowerCase().includes(search.toLowerCase());
    const matchTag = filterTag === 'All' || snippet.tags.includes(filterTag);
    return matchTitle && matchTag;
  });

  return (
    <div className="container">
      <form className="form" onSubmit={handleAddSnippet}>
        <input type="text" placeholder="Snippet Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Enter your code..." value={code} onChange={(e) => setCode(e.target.value)} rows="5" />
        <select value={tag} onChange={(e) => setTag(e.target.value)}>
          <option value="All">Select Tag</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
        </select>
        <button type="submit">Add Snippet</button>
      </form>

      <div className="filters">
        <input type="text" placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filterTag} onChange={(e) => setFilterTag(e.target.value)}>
          <option value="All">All Tags</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
        </select>
      </div>

      <div>
        {filteredSnippets.map((snippet) => (
          <div className="snippet" key={snippet._id}>
            <h3>{snippet.title}</h3>
            <div className="tag">{snippet.language}</div>
            <pre>{snippet.code}</pre>
            <button onClick={() => handleDeleteSnippet(snippet._id)} className="delete-btn">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SnippetManager;
