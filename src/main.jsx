import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// import './index.css'

import App from './App.jsx'
import Home from './pages/Home.jsx'

import Practices from './pages/Practices.jsx'
import LikeAndCounter from './pages/LikeAndCounter.jsx'
import TicTacToe from './pages/TicTacToe.jsx'
import ShoppingNotes from './pages/ShoppingNotes.jsx'
import SeishunButaYarouApp from './pages/SeishunButaYarouApp.jsx'

import Subjects from './pages/Subjects.jsx'
import Introduction from './pages/Introduction.jsx'
import IntallAndConfig from './pages/IntallAndConfig.jsx'
import PracticeTicTacToe from './pages/PracticeTicTacToe.jsx'
import PracticeShoppingNotes from './pages/PracticeShoppingNotes.jsx'
import AllAboutComponents from './pages/AllAboutComponents.jsx'

let router = createBrowserRouter([{
    path:'/',
    element:<App/>,
    children:[
        { path:'',element:<Home/> },
        { path:'practices',element:<Practices/> },
        { path:'practices/likencounter',element:<LikeAndCounter/> },
        { path:'practices/tictactoe',element:<TicTacToe/> },
        { path:'practices/shoppingnotes',element:<ShoppingNotes/> },
        { path:'practices/seishunbutayarouapp',element:<SeishunButaYarouApp/> },
        { path:'subjects',element:<Subjects/> },
        { path:'subjects/introduction',element:<Introduction/> },
        { path:'subjects/installdnconfig',element:<IntallAndConfig/> },
        { path:'subjects/practicetictactoe',element:<PracticeTicTacToe/> },
        { path:'subjects/practiceshoppingnotes',element:<PracticeShoppingNotes/> },
        { path:'subjects/allaboutcomponents',element:<AllAboutComponents/> },
    ]
}])

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {/* <App/> */}
        <RouterProvider router={router} />
    </StrictMode>,
)