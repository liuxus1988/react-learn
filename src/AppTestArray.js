// 练习Array相关操作

import { useState } from "react";

let nextId = 0;
// 测试删除数据
let initialArtists = [
    { id: 0, name: 'Marta Colvin Andrade' },
    { id: 1, name: 'Lamidi Olonade Fakeye' },
    { id: 2, name: 'Louise Nevelson' },
];

let initialShapes = [
    { id: 0, type: 'circle', x: 50, y: 100 },
    { id: 1, type: 'square', x: 150, y: 100 },
    { id: 2, type: 'circle', x: 250, y: 100 },
];

let initialCounters = [0, 0, 0];


export default function List() {
    const [name, setName] = useState('');
    const [artisits, setArtists] = useState([]);

    const [artists2, setArtists2] = useState(
        initialArtists
    );

    const [shapes, setShapes] = useState(
        initialShapes
    );

    const [counters, setCounters] = useState(
        initialCounters
    );

    function handleNameChange(e) {
        setName(e.target.value);
    }

    function handleAddArtist() {
        // setArtists([...artisits, { id: nextId++, name: name }]);
        // put the old items after the new item
        setArtists([{ id: nextId++, name: name }, ...artisits]);
    }

    function handleDeleteArtist(id) {
        setArtists2(artists2.filter(artist => artist.id !== id));
    }

    function handleClick() {
        const nextShapes = shapes.map(shape => {
            if (shape.type === 'square') {
                // No change
                return shape;
            } else {
                // Return a new circle 50px below
                return {
                    ...shape,
                    y: shape.y + 50,
                };
            }
        });
        // Re-render with the new array
        setShapes(nextShapes);
    }

    function handleIncrementClick(index) {
        const nextCounters = counters.map((counter, i) => {
            if (i === index) {
                return counter + 1;
            } else {
                return counter;
            }
        });
        setCounters(nextCounters);
    }


    return (
        <>
            <h1>Inspiring sculptors(adding to an array):</h1>
            <input type="text" value={name} onChange={handleNameChange} />
            <button onClick={handleAddArtist}>Add</button>
            <ul>
                {artisits.map(artist => (
                    <li key={artist.id}>{artist.name}</li>
                ))}
            </ul>
            <hr />

            <h1>Inspiring sculptors (removing from an array):</h1>
            <ul>
                {artists2.map(artist => (
                    <li key={artist.id}>
                        {artist.name}
                        <button onClick={() => handleDeleteArtist(artist.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <hr />

            <h1>Shapes (transforming an array):</h1>
            <button onClick={handleClick}>
                Move circles down!
            </button>
            {shapes.map(shape => (
                <div
                    key={shape.id}
                    style={{
                        background: 'purple',
                        position: 'absolute',
                        left: shape.x,
                        top: shape.y,
                        borderRadius:
                            shape.type === 'circle'
                                ? '50%' : '',
                        width: 20,
                        height: 20,
                    }} />
            ))}
            <hr />

            <h1>Counters (Replacing an item in an array):</h1>
            <ul>
                {counters.map((counter, i) => (
                    <li key={i}>
                        {counter}
                        <button onClick={() => {
                            handleIncrementClick(i);
                        }}>+1</button>
                    </li>
                ))}
            </ul>
            <hr />
        </>
    );
}