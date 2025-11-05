import { useState } from "react";

const initialList = [
  { id: 0, title: 'Big Bellies', seen: false },
  { id: 1, title: 'Lunar Landscape', seen: false },
  { id: 2, title: 'Terracotta Army', seen: true },
];

export default function AppUpdateArrs() {
  const [myList,setMyList]=useState(initialList);
  const [yourList,setYourList]=useState(initialList);


  function handleMyListClick(artWorkId, nextSeen) {
    /**Although the myNextList array itself is new,
     *  the items themselves are the same as in the original myList array.
     *  So changing artwork.seen changes the original artwork item.
     *  That artwork item is also in yourList, which causes the bug.
     *  Bugs like this can be difficult to think about,
     *  but thankfully they disappear if you avoid mutating state */
    // const myNextList = [...myList];
    // const artWork = myNextList.find(item => item.id === artWorkId);
    // artWork.seen = nextSeen; // Problem: mutates an existing item
    // setMyList(myNextList);

    // {...item, seen: nextSeen} creates a new object,创建了一个新对象来避免变异
    const nextList = myList.map(item =>
      item.id === artWorkId ? { ...item, seen: nextSeen } : item // Create a *new* object with changes
    );
    setMyList(nextList);
  }

  function handleYourListClick(artWorkId, nextSeen) {
    // const yourNextList = [...yourList];
    // const artWork = yourNextList.find(item => item.id === artWorkId);
    // artWork.seen = nextSeen;
    // setYourList(yourNextList);
    const nextList = yourList.map(item =>
      item.id === artWorkId ? { ...item, seen: nextSeen } : item
    );
    setYourList(nextList);
  }

  return (
    <div>
      <h1>Art Bucket List</h1>
      <h2>My list of art to see:</h2>
      <ItemList artworks={myList}
        onToggle={handleMyListClick} />
      <h2>Your list of art to see:</h2>
      <ItemList artworks={yourList} onToggle={handleYourListClick} />
    </div>
  );
}

function ItemList({ artworks, onToggle }) {
  return (
    <ul>
      {artworks.map(artwork => (
        <li key={artwork.id}>
          <label>
            <input
              type="checkbox"
              checked={artwork.seen}
              onChange={(e) =>
                onToggle(artwork.id, e.target.checked)
              }
            />
            {artwork.title}
          </label>
        </li>
      ))}
    </ul>
  );
}