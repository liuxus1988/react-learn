// to "remember" things, componentes use useState
import { useState, useEffect } from "react";
import Clock from "./Clock";

function Board({ isXNext, squares, onPlay }) {
  // 这样定义，那么下面这些子组件Square就可以共享这个状态了
  // const [squares, setSquares] = useState(Array(9).fill(null));
  // const [isXNext, setIsXNext] = useState(true);
  // React components need to return a single JSX element and not multiple adjacent JSX elements.所以用<></>包裹
  return (
    <>
      <div className="status">
        {calculateWinner(squares)
          ? "Winner: " + calculateWinner(squares)
          : "Next player: " + (isXNext ? "X" : "O")}
      </div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        {/* () => handleClick(0) is an arrow function, which is a shorter way to define functions
          <Square value={squares[8]} onSquareClick={handleClick(8)} />这种写法会直接调用handleClick(8)函数，而不是在点击按钮时调用它。
          会渲染，然后呢setSquares(nextSquares)又会触发重新渲染，就死循环了，所以要用箭头函数包裹一下，变成一个函数引用，在点击按钮时调用它
          Why didn’t this problem happen earlier? When you were passing onSquareClick={handleClick}, you were passing the handleClick function down as a prop.
           You were not calling it! But now you are calling that function right away
           —notice the parentheses in handleClick(0)—and that’s why it runs too early.
            You don’t want to call handleClick until the user clicks!
          */}
      </div>
    </>
  );

  // it’s conventional to use onSomething names for props which represent events and handleSomething for the function definitions which handle those events.
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    // why immutability is important, 轻量化重新渲染。考虑性能，另外呢。不变性让我们可以记录历史记录，做时间旅行之类的功能，可以让复杂的功能变得简单
    const nextSquares = squares.slice();
    if (isXNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
    // setSquares(nextSquares);
    // setIsXNext(!isXNext); //toggle
  }
}

function Square({ value, onSquareClick }) { //value和onSquareClick是props,所以要用{}解构，上面Square中属性要和这里定义的一样，就像java中的字段名
  return <button className="square" onClick={onSquareClick}>{value}</button>;
}

// export default function Game() {
function Game() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null) }]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove].squares;
  // always try to avoid redundant state.
  // it doesn’t store xIsNext as a separate state variable and instead figures it out based on the currentMove
  const isXNext = currentMove % 2 === 0;

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board isXNext={isXNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <div>{/* status */}</div>
        <ol>{moves}</ol>
      </div>
    </div>
  );

  function handlePlay(nextSquares) {
    const nexthistory = [...history.slice(0, currentMove + 1), { squares: nextSquares }];
    setCurrentMove(nexthistory.length - 1);
    setHistory(nexthistory);
  }

}

// function Square(props) {
//   // Each Square has its own state
//   const [value, setValue] = useState(null);

//   function handleClick() {
//     console.log('clicked');
//     setValue('X');
//   }

//   return <button className="square" onClick={handleClick}>{value}</button>;
// }

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

//  Remember: React uses one-way data flow, passing data down the component hierarchy from parent to child component. 

function FilterableProductTable({ products }) {
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <div>
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly} />
      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly} />
    </div>
  );
}

function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2">
        {category}
      </th>
    </tr>
  );
}

function ProductRow({ product }) {
  const name = product.stocked ? product.name :
    <span style={{ color: 'red' }}>
      {product.name}
    </span>;

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
}

function ProductTable({ products, filterText, inStockOnly }) {
  const rows = [];
  let lastCategory = null;

  products.forEach((product) => {
    if (
      product.name.toLowerCase().indexOf(
        filterText.toLowerCase()
      ) === -1
    ) {
      return;
    }
    if (inStockOnly && !product.stocked) {
      return;
    }
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={product.category} />
      );
    }
    rows.push(
      <ProductRow
        product={product}
        key={product.name} />
    );
    lastCategory = product.category;
  });

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange
}) {
  return (
    <form>
      <input
        type="text"
        value={filterText} placeholder="Search..."
        onChange={(e) => onFilterTextChange(e.target.value)} />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)} />
        {' '}
        Only show products in stock
      </label>
    </form>
  );
}

const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
];

export default function App() {
  return (
    <>
      <Game />
      <FilterableProductTable products={PRODUCTS} />
      <ClockApp />
    </>
  );
}

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function ClockApp() {
  const time = useTime();
  const [color, setColor] = useState('lightcoral');
  return (
    <div>
      <p>
        Pick a color:{' '}
        <select value={color} onChange={e => setColor(e.target.value)}>
          <option value="lightcoral">lightcoral</option>
          <option value="midnightblue">midnightblue</option>
          <option value="rebeccapurple">rebeccapurple</option>
        </select>
      </p>
      <Clock color={color} time={time.toLocaleTimeString()} />
    </div>
  );
}
// reactjs常见钩子函数,useState,useEffect,useContext,useReducer,useCallback,useMemo,useRef
// 浏览器安装React Developer Tools插件，可以在浏览器开发者工具中查看组件树和组件状态，目前大陆用Edge浏览器安装,大陆Chrome访问不了官网
