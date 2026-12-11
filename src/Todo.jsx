import React, { useState } from 'react'

function Todo() {
    const [newTodo, setNewTodo] = useState("")
    const [todos, setTodos] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedTodo = newTodo.trim();
        if (trimmedTodo) {
            setTodos([...todos, { text: trimmedTodo, complete: false }])
            setNewTodo("")
        }
    }

    const handleToggle = (index) => {
        setTodos(
            todos.map((todo, i) =>
                i === index ? { ...todo, complete: !todo.complete } : todo
            )
        )
    }

    const handleDelete = (index) => {
        setTodos(todos.filter((_, i) => i !== index))
    }

    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Todo App</h2>
                <span className="badge">Array State</span>
            </div>
            <div className="card-body">
                <form className="todo-form" onSubmit={handleSubmit}>
                    <input
                        className="input"
                        type="text"
                        placeholder="Add New Todo"
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                    />
                    <button className="btn btn-primary todo-add-btn" type="submit">
                        Add
                    </button>
                </form>

                {todos.length === 0 ? (
                    <p className="todo-empty">No tasks yet. Add one above!</p>
                ) : (
                    <ul className="todo-list">
                        {todos.map((todo, index) => (
                            <li className="todo-item" key={index}>
                                <label className="todo-label">
                                    <input
                                        type="checkbox"
                                        checked={todo.complete}
                                        onChange={() => handleToggle(index)}
                                    />
                                    <span className={`todo-text ${todo.complete ? 'completed' : ''}`}>
                                        {todo.text}
                                    </span>
                                </label>
                                <button
                                    type="button"
                                    className="btn btn-danger-sm"
                                    onClick={() => handleDelete(index)}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}

export default Todo;
