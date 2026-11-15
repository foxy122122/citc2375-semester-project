import { useState } from 'react';

export default function AddItem({ setItems }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [steamLink, setSteamLink] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const newItem = {
      id: Date.now(),
      name: title,
      img: image,
      type: genre,
      description,
      price: null,
      rating: null,
      steamLink,
    };

    setItems(currentItems => [...currentItems, newItem]);

    setTitle('');
    setGenre('');
    setDescription('');
    setImage('');
    setSteamLink('');
  }

  return (
    <main className="page add-page">
      <p>This is the page where you can add games to the collection.</p>
      <p>Please fill out all fields.</p>

      <form className="game-form" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Game Information</legend>

          <label htmlFor="title">Title:</label>
          <input
            type="text"
            name="title"
            id="title"
            value={title}
            required
            onChange={(event) => setTitle(event.target.value)}
          />
          <p>Title: the name of the game.</p>

          <label htmlFor="genre">Genre:</label>
          <input
            type="text"
            name="genre"
            id="genre"
            value={genre}
            required
            onChange={(event) => setGenre(event.target.value)}
          />
          <p>Genre: the genre of the game.</p>

          <label htmlFor="description">Description:</label>
          <textarea
            maxLength="200"
            name="description"
            id="description"
            value={description}
            required
            onChange={(event) => setDescription(event.target.value)}
          />
          <p>Description: a short description of the game.</p>
          <p>(max 200 characters)</p>
        </fieldset>

        <fieldset>
          <legend>External Links</legend>

          <label htmlFor="image">Image URL:</label>
          <input
            type="url"
            name="image"
            id="image"
            value={image}
            required
            onChange={(event) => setImage(event.target.value)}
          />
          <p>Image URL: a link to an image of the game.</p>

          <label htmlFor="steamlink">Steam Link:</label>
          <input
            type="url"
            name="steamlink"
            id="steamlink"
            value={steamLink}
            required
            onChange={(event) => setSteamLink(event.target.value)}
          />
          <p>Steam link: a link to the Steam page of the game.</p>
        </fieldset>

        <button type="submit">Add Game</button>
      </form>
    </main>
  );
}