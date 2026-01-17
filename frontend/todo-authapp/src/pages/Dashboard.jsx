import { useEffect, useState } from "react";
import { useAuth } from '../context/AuthContext.jsx';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodo } from '../api/todos.js';
import TodoList from "../components/TodoList.jsx";

function Dashboard() {

    const { token } = useAuth();

    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => { 
        const fetchTodos = async () => {
            setLoading(true);
            setError(null);

            try { 
                const data = await getTodos(token);
                setTodos(data);
            } catch (err) { 
                setError("Failed to load todos.");
                console.error("Could not get todos because", err.message);
            } finally {
                setLoading(false);
            };
        };
        fetchTodos();
    }, [token]);

    const handleCreateTodo = async () => {
            try{if (!text.trim()) return;
            const newTodo = await createTodo(text, token);
            setTodos(prev => [...prev, newTodo]);
                setText("");
            }
            catch (err) {
                setError("failed to create to do")
                console.error("Could not create the to do because", err.message)
        }
    }

    const handleUpdateTodo = async (id, newText) => {
        try {
            if (!newText.trim()) return;
            const updatedTodo = await updateTodo(id, newText, token);

            setTodos((prevTodos) => prevTodos.map((todo) =>
                todo._id === id ? updatedTodo : todo
            ));
        } catch (err) {
            setError("Failed to update to do.");
            console.error("To do couldn't be updated due to ", err.message);
        };
    }
    
    const handleToggle = async (id) => {
        try {
            const updatedTodo = await toggleTodo(id, token);
            setTodos((prevTodos) =>
                prevTodos.map((todo) => (
                    todo._id === id ? updatedTodo : todo
                )));
                console.log("API returned:", updatedTodo);
        } catch (err) {
            setError("Failed to toggle todo.");
            console.error("Could not toggle the item because ", err.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTodo(id, token);
            setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id));
        } catch (err) {
            setError("Failed to delete todo.");
            console.error("Could not delete the item because", err.message);
        }
    };

    return (
        <div className="flex items-start justify-center min-h-screen p-6 pt-10 bg-gray-100">
            <div className="w-full max-w-full p-6 bg-white shadow-lg rounded-xl">
                {loading && <p className="px-3 py-2 mb-4 text-red-700 bg-red-100 rounded" >Loading...</p>}
                {error && <p className="mb-4 text-gray-500">{ error }</p>}
                <h1 className="pb-3 mb-6 text-2xl font-semibold text-gray-800 border-b">Dashboard</h1>
                <TodoList
                    todos={todos}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                    onUpdate={handleUpdateTodo}
                    className="mb-6 space-y-2"
                />
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    type="submit"
                    onClick={handleCreateTodo}
                    className="px-4 py-2 m-4 text-white transition bg-blue-600 rounded hover:bg-blue-700"
                >
                    Add
                </button>
            </div>
        </div>
    )
}

export default Dashboard;