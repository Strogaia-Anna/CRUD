import { Link } from "react-router-dom";
import S from "./PostNew.module.css"

export const PostNew = () => {

    const onClick = (e) => {
        history.back()
    }

    const onSubmit = (e) => {
        e.preventDefault();
        const { target } = e;

        const formData = new FormData(target);
        const entries = formData.entries();

        const data = Object.fromEntries(entries);
        // TODO
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({content: data.content })
        };

        fetch('http://localhost:7070/posts', requestOptions)
            .then(response => {
                history.back()
            })
            .catch(error => {
                console.log('Error:', error)
            }); 
    };

    return (
        <div className={S.post_new}>
            <div className={S.post_new_menu}>
                <img src="/src/assets/stub3.jpg"/>
                <button onClick={onClick}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={onSubmit}>
                <textarea name="content" placeholder="Текст нового поста"></textarea>
                <i className="far fa-grin"></i>
                <button type="submit">Опубликовать</button>
            </form>
        </div>
    )
}