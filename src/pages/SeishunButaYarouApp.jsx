import { useState } from "react"

let animesData=[
    {mal_id:1,
        title:'Seishun Buta Yarou wa Bunny Girl Senpai no Yume wo Minai',
        year:2018,
        image:'/img/Season1.webp',
        score:8.23,
        synopsis:`Sindrom Pubertas yang langka dan sulit dijelaskan dianggap mitos. Penyakit ini hanya menyerang remaja, dan gejalanya begitu supranatural sehingga hampir tidak ada yang menganggapnya sebagai kejadian yang nyata. Namun, siswa SMA Sakuta Azusagawa tahu dari pengalaman pribadinya bahwa sindrom ini sangat nyata, dan kebetulan cukup umum di sekolahnya.<br><br>Mai Sakurajima adalah siswa SMA kelas tiga yang meraih ketenaran di masa mudanya sebagai aktris cilik, tetapi baru-baru ini menghentikan kariernya yang menjanjikan karena alasan yang tidak diketahui publik. Dengan sikapnya yang sulit didekati, ia dikenal di seluruh sekolah, tetapi tidak ada yang berani berinteraksi dengannya—sampai Sakuta melihatnya berkeliaran di perpustakaan dengan kostum gadis kelinci. Terlepas dari penampilannya, tampaknya tidak ada yang memperhatikannya, dan setelah menghadapinya, ia menyadari bahwa Mai adalah korban Sindrom Pubertas lainnya. Saat Sakuta mencoba membantu Mai melewati kesulitannya, tindakannya justru mempertemukannya dengan lebih banyak gadis yang menderita penyakit yang sulit dipahami ini.`},
    {mal_id:2,
        title:'Seishun Buta Yarou wa Yumemiru Shoujo no Yume wo Minai',
        year:2019,
        image:'/img/Movie1.webp',
        score:8.59,
        synopsis:`Enam bulan yang lalu, Sakuta Azusagawa secara tak sengaja bertemu dengan seorang gadis kelinci di perpustakaan. Sejak saat itu, ia bahagia bersama kekasihnya: Mai Sakurajima, gadis kelinci yang sama. Namun, kemunculan kembali cinta pertamanya yang misterius, Shouko Makinohara yang kini telah dewasa, menambah kerumitan baru dalam hubungannya dengan Mai. Lebih parah lagi, ia kemudian bertemu dengan Shouko, seorang gadis SMP, di rumah sakit, yang sedang menderita penyakit parah. Anehnya, bekas luka lamanya mulai berdenyut setiap kali ia berada di dekatnya.<br><br>Dengan situasi aneh Shouko yang entah bagaimana berputar di sekelilingnya, Sakuta harus berdamai dengan perasaannya sendiri yang saling bertentangan, entah baik atau buruk. Dengan nyawa seorang gadis di tangannya, apa yang bisa ia lakukan?`},
    {mal_id:3,
        title:'Seishun Buta Yarou wa Odekake Sister no Yume wo Minai',
        year:2023,
        image:'/img/Movie2.webp',
        score:7.75,
        synopsis:`Adik perempuan Sakuta Azusagawa, Kaede, akan segera menyelesaikan sekolah menengah pertama dan perlu membuat keputusan penting. Konselor sekolah yakin bahwa bersekolah di SMA daring adalah pilihan terbaik bagi Kaede, mengingat riwayatnya sebagai seorang yang tertutup dan fobia yang melumpuhkan terhadap kelas tradisional. Namun, Kaede ingin mendaftar di SMA Minegahara, sama seperti kakaknya, karena ia sangat menginginkan pengalaman SMA yang normal. Ia memohon kepada Sakuta; pacarnya, Mai Sakurajima; dan saudara tiri Mai, Nodoka Toyohama, untuk membantunya belajar untuk ujian masuk—dan mereka dengan antusias setuju. Namun, kehidupan SMA yang dibayangkannya tidak berjalan sesuai rencana. Dengan trauma yang belum terselesaikan yang semakin memuncak, Kaede bergulat dengan konflik dalam menentukan jalan masa depan seperti apa yang benar-benar ingin ia tempuh.`},
    {mal_id:4,
        title:'Seishun Buta Yarou wa Randoseru Girl no Yume wo Minai',
        year:2023,
        image:'/img/Movie3.webp',
        score:8.29,
        synopsis:`Saat Sakuta Azusagawa menunggu Mai Sakurajima di pantai pada hari kelulusan SMA-nya, ia bertemu dengan sosok Mai dari masa kecilnya sebagai aktor. Namun, ketika Mai akhirnya tiba, sosok Mai yang lebih muda menghilang, membuatnya bingung. Sakuta menemukan bekas luka yang tidak dikenal di tubuhnya saat pulang ke rumah, yang memperkuat kecurigaannya—ia terlibat dalam kasus lain Sindrom Pubertas yang tak terjelaskan.<br><br>Tak lama kemudian, Sakuta dan adik perempuannya, Kaede, menerima telepon dari ayah mereka. Ayah mereka memberi tahu mereka bahwa ibu mereka, yang baru saja keluar dari rumah sakit, ingin bertemu putrinya lagi. Mengalami kejadian-kejadian aneh saat mengunjungi ibunya bersama Kaede, Sakuta harus menemukan cara untuk mengatasi kelainan Sindrom Pubertas.`},
    {mal_id:5,
        title:'Seishun Buta Yarou wa Santa Claus no Yume wo Minai',
        year:2025,
        image:'/img/Season2.webp',
        score:8.18,
        synopsis:`Setelah lulus ujian masuk, Sakuta Azusagawa akhirnya mendaftar di universitas yang sama dengan pacarnya, Mai Sakurajima. Ia perlahan mulai terbiasa dengan lingkungan yang asing ini, menghadiri pertemuan mahasiswa dan berkenalan dengan teman-teman baru. Semuanya tampak berjalan lancar hingga sahabat Sakuta sekaligus anggota grup idola Sweet Bullet, Uzuki Hirokawa, mulai bertingkah.<br><br>Dengan bantuan rekan satu timnya di Sweet Bullet, Nodoka Toyohama, Sakuta menyadari bahwa ia telah menemukan kasus Sindrom Pubertas yang tak terjelaskan—Uzuki merasa tertekan oleh lonjakan popularitas yang tiba-tiba dan rumor tentang potensi karier solonya. Sementara Sakuta mencari solusi, kemunculan Sindrom Pubertas lainnya perlahan muncul dari balik bayang-bayang.`}]

function Logo(){
    return <h2 className="p-3 py-5 bg-[#3281b8] text-white text-center rounded-t-xl" style={{margin:0}}>👯‍♀️ Aplikasi Seishun Buta Yarou 👯‍♀️</h2>}
function NumResult({ animes }){
    return <p className="mx-auto mb-3">Ketemu <b>{animes.length}</b> hasil</p>}
function Search({ children }){
    let [query, setQuery] = useState('');

    return <><input className="m-3 w-1/2 mx-auto p-1 px-3 rounded-lg bg-gray-300 text-center font-semibold focus:scale-105 transition" placeholder="Cari anime..." type="search" value={query} onChange={e=>setQuery(e.target.value)}/>
    {/* <NumResult animes={animes}/> */}
    { children }
    </>}
function NavBarAnime({ children }){
    return <div className="flex flex-col bg-white rounded-t-lg">
        <Logo/>
        {/* <Search animes={animes}/> */}
        { children }
    </div>}
function Anime({ anime,onSelectedAnime }){
    return <li className="mb-2 border-b-2 border-[#104c75] cursor-pointer last:border-0 last:mb-0 hover:text-white hover:bg-[#3281b8] sm:flex md:items-center" onClick={()=>onSelectedAnime(anime.mal_id)}>
        <img src={anime.image} alt={`${anime.title} cover`} className="w-full sm:w-[100px]"/>
        <div className="p-2 sm:pt-0">
            <p className="mb-2 text-justify font-bold">{anime.title}</p>
            <p>{anime.year}</p>
        </div>
    </li>}
function AnimeList({ animes,onSelectedAnime }){
    return<ul>
        {animes.map(anime=>(
        <Anime key={anime.mal_id} anime={anime} onSelectedAnime={onSelectedAnime}/>))}
    </ul>}
function AnimeDetail({ selectedAnime }){
    return <><div className="mb-3 lg:flex">
            <img className="w-full rounded-lg lg:w-1/2" src={selectedAnime.image} alt={`${selectedAnime.title} cover`}/>
            <div className="p-3">
                <h2 style={{marginBottom:'12px'}}>{selectedAnime.title}</h2>
                <p>{selectedAnime.year} ⭐ {selectedAnime.score}</p>
            </div>
    </div>
    <p className="px-3 lg:px-5 lg:pb-5 text-justify indent-8"><em dangerouslySetInnerHTML={{__html:selectedAnime.synopsis}}></em></p></>}
function MainContentAnime({ children }){
    // let [selectedAnime, setSelectedAnime] = useState(animes[0])
    
    // function handleSelectedAnime(id){
    //     let newAnime=animes.filter(anime=>anime.mal_id===id)
    //     setSelectedAnime(newAnime[0]);}
    
    return <div className="grid grid-cols-2 gap-x-5 rounded-b-lg min-h-[730px] bg-white">
        {/* <ListBox animes={animes} onSelectedAnime={handleSelectedAnime}/> */}
        {/* <SelectedBox selectedAnime={selectedAnime}/>     */}
        { children }
    </div>}
// function SelectedBox({ selectedAnime }){
//     let [isOpen2, setIsOpen2] = useState(true)

//     return <div className="relative bg-gray-300 rounded-tl-lg rounded-br-lg">
//         <button className="absolute border-2 border-black bg-red-500 text-white size-7 cursor-pointer rounded-full top-[-14px] right-[50%] translate-x-[50%]" onClick={()=>setIsOpen2(open=>!open)}>
//             <div className="h-full font-semibold">{isOpen2 ?'–':'+'}</div>
//         </button>
//         { isOpen2 && (<AnimeDetail selectedAnime={selectedAnime}/>) }
//     </div>}

// function ListBox({ animes,onSelectedAnime }){
//     let [isOpen1, setIsOpen1] = useState(true)

//     return <div className="p-2 relative bg-gray-300 rounded-tr-lg rounded-bl-lg">
//         <button className="absolute border-2 border-black bg-red-500 text-white size-7 cursor-pointer rounded-full top-[-14px] right-[50%] translate-x-[50%]" onClick={()=>setIsOpen1(open=>!open)}>
//                 <div className="h-full font-semibold">{isOpen1 ?'–':'+'}</div>
//         </button>
//         { isOpen1 && (<AnimeList animes={animes} onSelectedAnime={onSelectedAnime} />) }
//     </div>}
function Box({ children }){
    let [isOpen, setIsOpen] = useState(true)

    return <div className="p-2 relative bg-gray-300 rounded-tr-lg rounded-bl-lg">
        <button className="absolute border-2 border-black bg-red-500 text-white size-7 cursor-pointer rounded-full top-[-14px] right-[50%] translate-x-[50%]" onClick={()=>setIsOpen(open=>!open)}>
                <div className="h-full font-semibold">{isOpen ?'–':'+'}</div>
        </button>
        { isOpen && children }
    </div>}


export default function SeishunButaYarouApp(){
    let [animes, setAnimes] = useState(animesData)
    let [selectedAnime, setSelectedAnime] = useState(animes[0])
    
    function handleSelectedAnime(id){
        let newAnime=animes.filter(anime=>anime.mal_id===id)
        setSelectedAnime(newAnime[0]);}

    return <main className="mb-6 kontainer">
        {/* <NavBarAnime animes={animes}/> */}
        <NavBarAnime>
            <Search>
                <NumResult animes={animes}/>
            </Search>
        </NavBarAnime>
        {/* <MainContentAnime animes={animes}/> */}
        <MainContentAnime>
            <Box><AnimeList animes={animes} onSelectedAnime={handleSelectedAnime}/></Box>
            <Box><AnimeDetail selectedAnime={selectedAnime}/></Box>
        </MainContentAnime>
    </main>}