import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggle, onDelete, onUpdate }) {
    
    if (!todos || todos.length === 0) {
        return (
            <p className='mt-6 text-center text-gray-500'>No to dos yet</p>
        )
    }
    return (
        <div className='mt-6 space-y-3'>
            {todos.map((todo) => (
                <TodoItem
                    key={todo._id || todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />
            ))}
        </div>
    );
}

export default TodoList;