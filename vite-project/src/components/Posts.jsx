import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import { Post } from "./Post"
import S from "./Posts.module.css"

export const Posts = () => {
    let [posts, setPosts] = useState([]);
    let navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:7070/posts')
            .then(response => {
                return response.json();
            })
            .then(data => setPosts(data))
            .catch(error => console.log(error));
    }, []);

    
    return (
        <div class={S.listPosts}> 
            <div class={S.newPost}>
                <Link to="/posts/new">Создать пост</Link>
            </div>
            {posts.map((item) => (
                <div key={item.id} onClick={() => navigate(`/posts/${item.id}`)}>
                    <Post data={item} />
                </div>
            ))}
        </div>
    )
}