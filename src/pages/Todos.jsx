import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Todos() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["todos"],
        queryFn: () => axios.get("https://jsonplaceholder.typicode.com/todos").then(res => res.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error.message}</p>;

    return (
        <div>
            <h1>Задачи</h1>
            <ul>
                {data.slice(0, 10).map(todo => (
                    <li key={todo.id}>
                        {todo.title} - {todo.completed ? "✅" : "❌"}
                    </li>
                ))}
            </ul>
        </div>
    );
}
