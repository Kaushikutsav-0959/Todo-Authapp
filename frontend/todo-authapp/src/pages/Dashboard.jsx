import { useEffect, useState } from "react";
import { useAuth } from '../context/AuthContext.jsx';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../api/todos.js';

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
            } finally {
                setLoading(false);
            };
        };
        fetchTodos();
     }, [token]);

    return (
        <div className="min-h-screen p-6 bg-gray-100">
            {loading && <p>Loading...</p>}
            {error && <p className="mb-4 text-red-500">{ error }</p>}
            <h1 className="mb-6 text-3xl font-bold">Dashboard</h1>
            <ul className="space-y-3">
                {todos.map(todo=>(
                    <li
                        key={todo._id}
                        className="flex items-center justify-between p-3 bg-white rounded shadow"
                    >{todo.text}</li>
                ))}
            </ul>
        </div>
    )
}

export default Dashboard;