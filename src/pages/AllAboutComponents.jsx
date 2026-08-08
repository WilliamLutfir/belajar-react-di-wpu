export default function AllAboutComponents(){
    return <main className="kontainer">
        <h1>Semua Tentang Komponen</h1>
        <h2>Component</h2>
        <ul className="listDisc">
            <li>Aplikasi React terbuat dari bbrp komponen".</li>
            <li>Komponen pd React pd dsrnya adalah function pd JavaScript (jsx)!</li>
            <li>Komponen adalah bagian dari UI yg memiliki logika & tampilan tersendiri.</li>
            <li>Komponen bisa sekecil tombol atau sebesar seluruh halaman!</li>
            <li>Bisa terserah kita utk merancang suatu komponen,dengan cara melakukn komposisi (compose) komponen yang baik dan benar.</li>
        </ul>
        <h2>Contoh Component</h2>
        <img src="/img/Component.PNG" className="p lg:w-[50%]" alt="Component.PNG"/>
        <h2>Ukuran Component</h2>
        <img src="/img/UkuranComponent.PNG" className="p lg:w-[50%]" alt="UkuranComponent.PNG"/>
        <h2>Memecah UI Menjdi Component</h2>
        <img src="/img/MemecahUI.PNG" className="p lg:w-[50%]" alt="MemecahUI.PNG"/>
        <h2>Tips Memecah UI Menjdi Component</h2>
        <ol className="p list-decimal list-inside">
            <li>Pisahkn UI secara logis, antara content & layout.</li>
            <li>Pikirkn reusability.</li>
            <li>Perhatikan kompleksitas.</li>
            <li>Gaya/kebiasaan coding.</li>
            <li>Mulai dari komponen besar, lalu pecah.</li>
        </ol>
        <h2>Pertanyaan Yg Diajukn Ke Diri Sendiri Ketika Bertemu Dgn Component</h2>
        <ol className="p list-decimal list-inside">
            <li>Apakah didlm komponen terdpt 'bagian' konten atau layout yg bisa dipisahkn?</li>
            <li>Apakah mungkin utk digunakn kembali?</li>
            <li>Apakah suatu komponen melakukn terlalu banyak hal?</li>
            <li>Apakah terlalu bergantung pd banyak props?</li>
            <li>Apakah JSX nya jdi terlalu kompleks?</li>
        </ol>
        <p className="p">Jika jawabannya 'iya', maka kemungkinan utk butuh komponen baru!</p>
        <h2>Kategori Component</h2>
        <ol className="p list-decimal list-inside">
            <li>Stateless / Presentational.</li>
            <li>Stateful.</li>
            <li>Structural.</li>
        </ol>
        <h2>Stateless / Presentational Component</h2>
        <ul className="listDisc">
            <li>Tdk memiliki state.</li>
            <li>Menerima props utk menampilkn data/konten.</li>
            <li>Biasanya komponen kecil & reusable.</li>
        </ul>
        <img src="/img/Stateless.PNG" className="p lg:w-[50%]" alt="Stateless.PNG"/>
        <h2>Stateful Componenent</h2>
        <ul className="listDisc">
            <li>Memiliki state.</li>
            <li>Bisa dibuat reusable.</li>
        </ul>
        <img src="/img/Stateful.PNG" className="p lg:w-[50%]" alt="Stateful.PNG"/>
        <h2>Structural Component</h2>
        <ul className="listDisc">
            <li>Berperan utk membuat struktur aplikasi (layout, screen, pages).</li>
            <li>Digunakn saat menggabungkn banyak komponen lain (dihasilkn dari komposisi).</li>
            <li>Berukuran besar & biasanya non-reusable.</li>
        </ul>
        <img src="/img/Structural.PNG" className="p lg:w-[50%]" alt="Structural.PNG"/>
        <h2>Masalah Pd Component</h2>
        <h2>Masalah Prop Drilling</h2>
        <p className="p">Utk mengatasi masalah prop drilling, kita gunakan hook useContext utk mempermudah pengelolaan state ke komponen lainnya!</p>
        <h2>Component Composition</h2>
        <ul className="listDisc">
            <li>Sebuah teknik utk merancang/membuat komponen yg benar.</li>
            <li>Proses memecah bagian" menjdi komponen kecil, lalu menggabungknnya menjdi komponen yg lebih besar.</li>
            <li>Bertujuan agar komponen" tsb mudah utk dikelola & digunakn kembali.</li>
        </ul>
        <h2>Manfaat Component Composition</h2>
        <ul className="listDisc">
            <li><b>Reusability</b> : Komponen dpt dgn mudah digunakn kembali di berbagai tempat pd aplikasi kita.</li>
            <li><b>Modularity</b> : Memecah UI menjdi komponen kecil agar mudah utk dikelola & dipahami.</li>
            <li><b>Separation of Concern</b> : Setiap komponen dpt fokus pd fungsionalitasnya yg spesifik, agar mudah utk di-test/debug.</li>
            <li><b>Code Maintainability</b> : Mudah utk diubah dikemudian hari.</li>
        </ul>
        <h2>Cara Membuat Component Composition Yg Bagus</h2>
        <ul className="listDisc">
            <li>Buat komponen agar mengerjakn hal yg spesifik.</li>
            <li>Gunakn <b>'Container Componenent'</b>.</li>
            <ul className="listCircle">
                <li>Memanfaatkn prop spesial : <b>children</b>.</li>
                <li>Bisa digunakn utk memperbaiki prop drilling.</li>
            </ul>
        </ul>
        <h2>Container Component, Menggunakn &#123; children &#125;</h2>
        <img src="/img/ContainerComponent.PNG" className="p lg:w-[50%]" alt="ContainerComponent.PNG"/>
        <img src="/img/ContainerComponent2.PNG" className="p lg:w-[50%]" alt="ContainerComponent2.PNG"/>
    </main>}