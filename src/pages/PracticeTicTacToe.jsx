export default function PracticeTicTacToe(){
    return <main className="kontainer">
        <h1>Latihan Tic Tac Toe</h1>
        <h2>Tahapan Pengerjaan</h2>
        <ol className="p list-inside list-decimal">
            <li>Persiapan</li>
            <li>Membuat papan permainan.</li>
            <li>Menambah pemain lawan.</li>
            <li>Menentukan pemenang.</li>
            <li>Menambahkn fitur 'time travel'.</li>
            <li>Refactor.</li>
        </ol>
        <h2>Konsep Lifting State Up</h2>
        <p>Kita akan mengangkat nilai di komponen kecil ke komponen parentnya (satu level diatasnya), supaya yg tahu nilainya adalah parentnya, agar komponen kecil lainnya tahu nilai yg berada di komponen parentnya.</p>
        <h2>Kondisi State</h2>
        <p>Kondisi state saat ini perubahan keadaan, hanya diketahui oleh komponen &lt;Square/&gt; yg lgi diklik saja.</p>
        <img src="/img/StateHanyaDiKomponenKecil.PNG" className="p lg:w-[50%]" alt="StateHanyaDiKomponenKecil.PNG"/>
        <h2>Melakukn Lifting State Up</h2>
        <p className="p">Dgn melakukn mengangkat/memindhkn state ke komponen di atasnya.</p>
        <img src="/img/MelakuknLiftingStateUp.PNG" className="p lg:w-[50%]" alt="MelakuknLiftingStateUp.PNG"/>
        <p className="p">Komponen parent memiliki informasi thd keadaan dari semua komponen kecilnya.</p>
        <h2>Penjelasan Ttg Immutability (Kekekalan)</h2>
        <p className="p">Pd saat membuat nilai state, sebisa mungkin harus immutable (gk bisa berubah-ubah nilainya).</p>
        <p className="p">Kita menggunakn array method .slice() pd saat buat array didlm fungsi handleClick(), ini digunakn utk membuat copy dari array Squares, karena kita tdk akan memodifikasi array Squares awl, karena kita akan menggunakn konsep immutability.</p>
        <p className="p">Ada 2 pendekatn utk mengubah data, pendekatn pertama, dgn mengubah/melakukn mutasi trhdp datanya dgn cara mengganti datanya secara lgsg :</p>
        <img src="/img/ModifDataSecaraLgsg.PNG" className="p lg:w-[50%]" alt="ModifDataSecaraLgsg.PNG"/>
        <p className="p">Pendekatan kedua, kita mengubah datanya tanpa mengubah array state aslinya/awlnya, :</p>
        <img src="/img/ModifDataSecaraMembuatCopy.PNG" className="p lg:w-[50%]" alt="ModifDataSecaraMembuatCopy.PNG"/>
        <p className="p">Kita punya array awl, lalu punya array copy dari yg awl dgn nilai yg berbeda, baru nnti dipindahkn/timpa ke array awl.</p>
        <p className="p">Dgn cara ini ada bbrp keunungan. Dgn melakukn immutability akan membuat fitur yg kompleks jdi lebih utk diimplementasikn. Bahkn nnti akan mengimplementasikn 'time travel' agar bisa mereview game history & loncat ke keadaan sebelumnya.</p>
        <p className="p">Manfaat dari immutability, secara default semua child komponen melakukn re-render secara otomatis, ketika state dari parent komponenya berubah. Ini termasuk komponen child yg tdk terkena perubahan. Walaupun proses re-rendering ini terkadang tdk ternotice, tapi biasanya kita ingin skip proses re-rendering, utk alasan performance. dgn melakukn immutability itu membuat biayanya menjdi lebih murah secara performance utk sebuah komponen saat membandingkn apakah ada perubahan data atau tdk. Jdi sebaiknya membuat wadah yg baru utk menyimpn data yg baru.</p>
        <h2>Lifting State Up Lgi</h2>
        <p className="p">'Memindhkn' state ke komponen di atsnya lgi utk membuat history keadaan.</p>
        <img src="/img/LiftingStateUpLgi.PNG" className="p lg:w-[50%]" alt="LiftingStateUpLgi.PNG"/>
    </main>}