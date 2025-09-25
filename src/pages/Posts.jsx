import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Posts() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["posts"],
        queryFn: () => axios.get("https://jsonplaceholder.typicode.com/posts").then(res => res.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error.message}</p>;

    return (
        <div>
            <h1>Посты</h1>
            <ul>
                {data.slice(0, 10).map(post => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    );
}
