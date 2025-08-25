import {
    createBrowserRouter
} from "react-router-dom";

import { Main } from "./components/Main";
import { Posts } from "./components/Posts";
import { Post } from "./components/Post";
import { PostNew } from "./components/PostNew";
import { PostEdit } from "./components/PostEdit";


export const router = createBrowserRouter([
    {
        path: "/",
        exact: true,
        element: <Main/>,

        children: [
            {
                path: "/posts",
                exact: true,
                element: <Posts/>,
            },
            {
                path: "/posts/:id",
                element: <Post/>
            },
            {
                path: "/posts/new",
                element: <PostNew/>,
            },
            {
                path: "/posts/:id/edit",
                element: <PostEdit/>
            }
        ]
    },
]);