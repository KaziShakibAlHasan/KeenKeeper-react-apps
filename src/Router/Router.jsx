import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import HomePage from "../Component/HomePage/HomePage";
import Timeline from "../Component/Timeline/Timeline";
import Stats from "../Component/Stats/Stats";
import ErrorPage from "../Component/ErrorPage/ErrorPage";
import DetailsFriends from "../Component/Friends/DetailsFriends";



export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children:([
            {
                index: true,
                Component:HomePage
            },
            {
                path:'friends/:id',
                loader: () => fetch('../../public/friends.json'),
                Component: DetailsFriends
            },
            {
                path: 'timeline',
                Component: Timeline
            },
            {
                path: 'stats',
                
                Component: Stats
            }
            
        ]),
        errorElement: <ErrorPage/>
    }
])