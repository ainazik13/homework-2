import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Users() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["users"],
        queryFn: () => axios.get("https://jsonplaceholder.typicode.com/users").then(res => res.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error.message}</p>;

    return (
        <div>
            <h1>Пользователи</h1>
            <ul>
                {data.map(user => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    );
}
