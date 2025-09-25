import { Routes, Route, Link } from "react-router-dom";
import Users from "./pages/Users.jsx";
import Posts from "./pages/Posts.jsx";
import Todos from "./pages/Todos.jsx";

export default function App() {
    return (
        <div>
            <nav>
                <Link to="/users">Пользователи</Link> |{" "}
                <Link to="/posts">Посты</Link> |{" "}
                <Link to="/todos">Задачи</Link>
            </nav>

            <Routes>
                <Route path="/users" element={<Users />} />
                <Route path="/posts" element={<Posts />} />
                <Route path="/todos" element={<Todos />} />
            </Routes>
        </div>
    );
}
