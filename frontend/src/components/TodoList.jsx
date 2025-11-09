import React, { useState, useEffect } from 'react';

// Helper function to save tasks to localStorage
const saveTasksToLocalStorage = (tasks) => {
    localStorage.setItem('todoList', JSON.stringify(tasks));
};

// Helper function to get tasks from localStorage
const getTasksFromLocalStorage = () => {
    const savedTasks = localStorage.getItem('todoList');
    return savedTasks ? JSON.parse(savedTasks) : [];
};

const TodoList = () => {
    // State to hold the tasks
    const [tasks, setTasks] = useState(getTasksFromLocalStorage());
    const [newTask, setNewTask] = useState('');

    // Function to add a new task
    const addTask = () => {
        if (newTask.trim()) {
            const newTaskObj = { id: Date.now(), text: newTask, completed: false };
            const updatedTasks = [...tasks, newTaskObj];
            setTasks(updatedTasks);
            saveTasksToLocalStorage(updatedTasks); // Save to localStorage
            setNewTask('');
        }
    };

    // Function to mark a task as completed
    const toggleTaskCompletion = (id) => {
        const updatedTasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        setTasks(updatedTasks);
        saveTasksToLocalStorage(updatedTasks); // Save to localStorage
    };

    // Function to remove a task
    const removeTask = (id) => {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
        saveTasksToLocalStorage(updatedTasks); // Save to localStorage
    };

    return (
        <div className="todo-list">
            <h1>Todo List</h1>

            {/* Input field and button to add tasks */}
            <div className='todo-input'>
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a new task"
                />
                <button onClick={addTask}>Add Task</button>
            </div>

            {/* Task list */}
            <ul>
                {tasks.map((task) => (
                    <div key={task.id} className='task-item'>
                        <button style={{ cursor: 'pointer', marginRight: '10px' }} onClick={() => toggleTaskCompletion(task.id)}>{task.completed ? '✔️' : '⭕'}</button>
                        <li style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                            {task.text}
                        </li>
                        <button onClick={() => removeTask(task.id)} style={{ marginLeft: '10px' }}>❌</button>
                    </div>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;
