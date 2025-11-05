1: 项目一开始，只有/public, /src, package.json.
2: 在当前项目目录下npm install nodejs会根据当前文件夹下的package.json下载依赖，并创建/node_modules. 并且锁定依赖的版本而创建package-lock.json.
3: package-log.json保证在不同环境中使用相同的版本，避免因版本不同导致兼容问题等.
index.js理解：it is the bridge between the component you created in the App.js file and the web browser.
App.js: 创建组件
export default function test(){} export表示其他组件可以调用，default表示test时这个js的main函数
JSX: javascript XML
css 常用选择器
4：react重要概念：a React component is a JavaScript function that you can sprinkle with markup. 
5：<></> This empty tag is called a Fragment. Fragments let you group things without leaving any trace in the browser HTML tree.
6: 意义:But as the Web became more interactive, logic increasingly determined content. JavaScript was in charge of the HTML! This is why in React, rendering logic and markup live together in the same place—components.
7：React components use props to communicate with each other.
7.1 属性就像参数之于函数：They serve the same role as arguments serve for functions
8：Don’t try to “change props”.而是通过钩子函数useState去改变属性的值, State is isolated and private
9：Props are read-only snapshots in time: every render receives a new version of props.
10：Usually you don’t need the whole props object itself, so you destructure it into individual props.
11: state: A state variable’s value never changes within a render, even if its event handler’s code is asynchronous.
12: React keeps the state values “fixed” within one render’s event handlers. You don’t need to worry whether the state has changed while the code is running.
13:Updater functions run during rendering, so updater functions must be pure and only return the result. Don’t try to set state from inside of them or run other side effects.
14:However, although objects in React state are technically mutable, you should treat them as if they were immutable—like numbers, booleans, and strings. Instead of mutating them, you should always replace them.
在决定文件大小用什么单位的时候，我居然会参考操作系统用的默认单位。kb并且括号了多少b