import React from 'react';
import './App.css';
import { useState } from 'react';

function App() {
  const [toDos, setTodos] = useState([]);
  const [toDo, setToDo] = useState('');

  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>

      <div className="subHeading">
        <br />
        <h2>Whoop, it's Wednesday 🌝 ☕</h2>
      </div>

      <div className="input">
        <input
          value={toDo}
          onChange={(e) => setToDo(e.target.value)}
          type="text"
          placeholder="🖊️ Add item..."
        />

        <i
          className="fas fa-plus"
          onClick={() => {
            if (toDo.trim() !== '') {
              setTodos([
                ...toDos,
                {
                  id: Date.now(),
                  text: toDo,
                  status: false,
                },
              ]);
              setToDo('');
            }
          }}
        ></i>
      </div>

      <div className="todos">
        {toDos.map((obj) => {
          return (
            <div className="todo" key={obj.id}>
              <div className="left">
                <input
                  type="checkbox"
                  checked={obj.status}
                  onChange={(e) => {
                    setTodos(
                      toDos.map((item) =>
                        item.id === obj.id
                          ? { ...item, status: e.target.checked }
                          : item
                      )
                    );
                  }}
                />

                <p>{obj.text}</p>
              </div>

              <div className="right">
                <i
                  className="fas fa-times"
                  onClick={() => {
                    setTodos(
                      toDos.filter((item) => item.id !== obj.id)
                    );
                  }}
                ></i>
              </div>
            </div>
          );
        })}

        {toDos.map((obj) => {
          if (obj.status) {
            return <h1 key={obj.id}>{obj.text}</h1>;
          }
          return null;
        })}
      </div>
    </div>
  );
}

export default App;