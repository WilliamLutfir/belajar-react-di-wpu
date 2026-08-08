export default function Subjects(){
    return <main className="kontainer">
        <h1>Daftar Materi</h1>
        <ol className="list-inside list-decimal">
            <li><a href="/subjects/introduction" className="underline text-blue-600 hover:no-underline">Perkenalan ReactJS</a>
            </li>
            <li><a href="/subjects/installdnconfig" className="underline text-blue-600 hover:no-underline">Instalasi & Konfigurasi ReactJS</a></li>
            <li><a href="/subjects/practicetictactoe" className="underline text-blue-600 hover:no-underline">Latihan Tic Tac Toe</a></li>
            <li><a href="/subjects/practiceshoppingnotes" className="underline text-blue-600 hover:no-underline">Latihan Catatan Belanja</a></li>
            <li><a href="/subjects/allaboutcomponents" className="underline text-blue-600 hover:no-underline">Semua Tentang Komponen</a></li>
        </ol>
    </main>
}