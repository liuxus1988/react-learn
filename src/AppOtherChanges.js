import { useState } from "react";

// The JavaScript reverse() and sort() methods are mutating the original array, so you can’t use them directly.
// However, you can copy the array first, and then make changes to it.
const initialList = [
  { id: 0, title: 'Big Bellies' },
  { id: 1, title: 'Lunar Landscape' },
  { id: 2, title: 'Terracotta Army' },
];

export default function AppOtherChanges() {
  const [list,setList]=useState(initialList);
  
  function handleClick() {

    const nextList = [...list];
    nextList.reverse();
    setList(nextList);
    /**
     * However, even if you copy an array, you can’t mutate existing items inside of it directly 
     * const nextList = [...list];
     * nextList[0].seen = true; // Problem: mutates list[0]
     * setList(nextList);
     * 
     * Although nextList and list are two different arrays, nextList[0] and list[0] point to the same object.
     * You can solve this issue in a similar way to updating nested JavaScript objects—by copying individual items you want to change instead of mutating them
     * */
  }
  
  return (
    <div>
      <h1>Other Changes:test reverse</h1>
      <button onClick={handleClick}>Reverse List</button>
      <ul>
        {list.map(item => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
