import React, { useState, useCallback, useMemo } from 'react';
import './Tasks.css'; 

const ChildButton = React.memo(({ onClick, label }) => {
  console.log(`[Задание 1] Рендер кнопки: ${label}`);
  return (
    <button className="btn btn-primary" onClick={onClick}>
      {label}
    </button>
  );
});

export const CounterTask = () => {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="task-card">
      <h2>1. useCallback + Memo</h2>
      <p>Текущий счет: <strong>{count}</strong></p>
      <ChildButton onClick={handleClick} label="Увеличить счетчик" />
    </div>
  );
};

export const FilteredListTask = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
  ]);
  const [query, setQuery] = useState('');

  const filteredUsers = useMemo(() => {
    console.log('[Задание 2] Фильтрация...');
    return users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()));
  }, [users, query]);

  const handleAdd = useCallback(() => {
    const name = prompt('Имя нового пользователя:');
    if (name) setUsers(prev => [...prev, { id: Date.now(), name }]);
  }, []);

  return (
    <div className="task-card">
      <h2>2. useMemo + useCallback</h2>
      <div>
        <input 
          className="input-field"
          placeholder="Поиск по имени..." 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
        />
        <button className="btn btn-success" onClick={handleAdd}>
          Добавить
        </button>
      </div>
      <ul className="user-list">
        {filteredUsers.map(u => (
          <li key={u.id} className="user-item">👤 {u.name}</li>
        ))}
      </ul>
    </div>
  );
};