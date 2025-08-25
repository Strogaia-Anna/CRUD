import { useState, useEffect, useRef } from 'react';
import S from "./PostEdit.module.css"

export const PostEdit = () => {
    const ref = useRef();
    let [post, setPost] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:7070${location.pathname.replace('/edit', '')}`)
            .then(response => {
                return response.json();
            })
            .then(data => {
                setPost(data.post)
                ref.current.value = data.post.content;
            })
            .catch(error => {
                console.log(error)
            });
    }, []);

    const onClick = () => {
        history.back()
    }
    const onSubmit = (e) => {
        e.preventDefault();
        const { target } = e;

        const formData = new FormData(target);
        const entries = formData.entries();

        const data = Object.fromEntries(entries);

        const requestOptions = {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({content: data.content, id: post.id })
        };

        fetch(`http://localhost:7070${location.pathname.replace('/edit', '')}`, requestOptions)
            .then(response => {
               history.back()
            })
            .catch(error => {
                console.log(error)
            });
    }

    return (
        <div className={S.post_edit}>
            <div className={S.post_edit_header}>
                <div>Редактировать публикацию</div>
                <button onClick={onClick}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={onSubmit}>
                <div className={S.form_content}>
                    <img className={S.user_img} src="/src/assets/stub5.jpg"/>
                    <textarea ref={ref} name="content"></textarea>
                    <i className="far fa-grin"></i>
                </div>
                
                <div className={S.post_edit_menu}>
                    <img src="/src/assets/stub4.jpg"/>
                </div>
                <div className={S.post_edit_footer}>
                    <button type="submit">Сохранить</button>
                </div>
                
            </form>
        </div>
    )
}