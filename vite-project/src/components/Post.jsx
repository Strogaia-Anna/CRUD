import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
import S from "./Post.module.css"

export const Post = (props) => {
    let [post, setPost] = useState(null);

    useEffect(() => {
        if (props.data) {
            setPost(props.data)
        } else {
            fetch(`http://localhost:7070${location.pathname}`)
                .then(response => {
                    return response.json();
                })
                .then(data => {
                    setPost(data.post)
                })
                .catch(error => {
                    console.log(error)
                });
        }
        
    }, []);
    const Delete = () => {
        const requestOptions = {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        };

        fetch(`http://localhost:7070${location.pathname}`, requestOptions)
            .then(response => {
                history.back()
            })
            .catch(error => {
                console.log('Error:', error)
            }); 
    }
    let navigate = useNavigate();

    return (
        <div className={S.post}>
            <div className={S.post_header}>
                <img src="/src/assets/stub1.jpg"/>
            </div>
            <div className={S.post_content}>
               {post?.content}
            </div>
            <div className={S.post_actions}>
                <button><i className="far fa-thumbs-up"></i>Нравится</button>
                <button><i className="far fa-comment-alt"></i>Комментировать</button>
            </div>
            {location.pathname === "/posts" && <div className={S.post_comment}>
                <img src="/src/assets/stub2.jpg" />
            </div>}
            {location.pathname !== "/posts" && <div className={S.post_buttons}>
                <button className={S.post_change} onClick={() => navigate(`/posts/${post.id}/edit`)}>Изменить</button>
                <button className={S.post_delete} onClick={Delete}>Удалить</button>
            </div>}
        </div>
    )
}

