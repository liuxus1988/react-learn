import { useState } from "react";
import { useImmer } from "use-immer";

const initialList = [
  { id: 0, title: 'Big Bellies', seen: false },
  { id: 1, title: 'Lunar Landscape', seen: false },
  { id: 2, title: 'Terracotta Army', seen: true },
];
/**Generally, you shouldn’t need to update state more than a couple of levels deep.
 *  If your state objects are very deep,
 *  you might want to restructure them differently so that they are flat
 * React 中应避免深层嵌套的状态结构，建议将状态设计得扁平化，最多嵌套一两层。
简单来说，深层嵌套的状态会让状态更新、维护和性能优化变得麻烦，扁平化设计能大幅提升开发效率和代码可维护性。
If you don’t want to change your state structure, you might prefer to use Immer,
 which lets you write using the convenient but mutating syntax and takes care of producing the copies for you. */
export default function AppImmer() {
  const [myList, updateMyList] = useImmer(initialList);
  const [yourList, updateYourList] = useImmer(initialList);

  function handleMyListClick(artWorkId, nextSeen) {
    updateMyList(draft => {
      const artWork = draft.find(item => item.id === artWorkId);
      artWork.seen = nextSeen;
    });
  }

  function handleYourListClick(artWorkId, nextSeen) {
    updateYourList(draft => {
      const artWork = draft.find(item => item.id === artWorkId);
      artWork.seen = nextSeen;
    });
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
