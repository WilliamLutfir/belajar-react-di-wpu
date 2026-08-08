import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { Outlet, Link } from 'react-router-dom'

function App(){
    return <>
        <nav className="m-3 mt-6 p-4 font-semibold text-lg bg-[#C2E2FA] text-[#6f2dff] rounded-full border">
            <div className="flex justify-evenly">
                <Link to="/" className="px-4 rounded-full hover:text-[#FF8F8F] hover:bg-[#FFF1CB]">Beranda</Link>
                <Link to="/subjects" className="px-4 rounded-full hover:text-[#FF8F8F] hover:bg-[#FFF1CB]">Materi</Link>
                <Link to="/practices" className="px-4 rounded-full hover:text-[#FF8F8F] hover:bg-[#FFF1CB]">Latihan</Link>
            </div>
        </nav>
        <Outlet/>
    </>}

export default App