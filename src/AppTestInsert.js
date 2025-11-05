import { useState } from "react";

const initialArtists = [
  { id: 0, name: 'Marta Colvin Andrade' },
  { id: 1, name: 'Lamidi Olonade Fakeye' },
  { id: 2, name: 'Louise Nevelson' },
];

let nextId = 3;

export default function App() {
  const [artists, setArtists] = useState(initialArtists);
  const [name, setName] = useState('');
  function testInsert() {
    const position = 1;
    const nextInitialArtists = [
      ...initialArtists.slice(0, position),
      { id: nextId++, name: name },
      ...initialArtists.slice(position),
    ];
    setArtists(nextInitialArtists);
    setName('');
    alert(nextId);
  }
  return (
    <div>
      <h1>Inspiring Sculptors</h1>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="New artist name"
      />
      <button onClick={testInsert}>Add artist at position 1</button>
      <ul>
        {artists.map(artist => (
          <li key={artist.id}>{artist.name}</li>
        ))}
      </ul>
    </div>
  );
}
