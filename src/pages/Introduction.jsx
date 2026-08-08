import Likes from "../components/Likes"
import Counter from "../components/Counter"
import Counter2 from "../components/Counter2"


function CobaReactCDN(){
    return <div className="p">
        <p className="text-blue-500 font-bold">Ini dari React!</p>
        <p className="text-blue-500 font-bold">Belajar React Bareng Pak Sandhika 🚀</p>
    </div>}
// Komponen Bersarang
      // Gunakn PascalCase
function KomponenBersarang(){
    return <div className="p-3 p bg-blue-100 rounded-lg">
        <CobaReactCDN/>
    </div>}
// Reusable
function Reusable(){
    return <div className="p-3 inline-block p w-max bg-blue-100 rounded-lg">
        <CobaReactCDN/>
        <CobaReactCDN/>
    </div>}
// Props
function Header(props){
                                                                  // tanda buka&tutup kurung kurawal disini digunakn utk masuk kedlm skrip JavaScript, pd saat lgi ada di JSX
    return <p className="p font-bold text-blue-500">Selamat Datang {props.name}!</p>
}
function Pr0ps(){
    return <div className="p-3 p w-max bg-blue-100 rounded-lg">
        <Header name="William" />
        <Header name="Lutfir" />
    </div>}
// Refactor Props
              // Melakukn destructuring pd props
function Header2({name}){                    
    return <p className="p font-bold text-blue-500">Selamat Datang {name?name:'William'}!</p>
}
function RefactorPr0ps(){
    return <div className="inline-block p p-3 w-max bg-blue-100 rounded-lg">
        <Header2 />
        <Header2 name="Harjo" />
    </div>}
// Looping Elemn Array
function LoopingElmnArray(){
    let no=0
    let students=['William','Lutfir','Rahman','Harjo']
    return <div className="inline-block p p-3 w-max bg-blue-100 rounded-lg">
        <ul className="listDisc font-bold text-blue-500">{
                               // Pd callback, gunakn kurung biasa () bukan gunakn kurung kurawal {}, nnti akan bentrok dgn utk membuka skrip JavaScript, pd saat lgi ada di JSX
            students.map(student=>(
                 // Jika menggunakn method .map(), elemn li harus memiliki key yg unik!
                <li key={no++}>{student}</li>
            ))
        }</ul>
    </div>}


export default function Introduction(){
    return <main className="kontainer">
        <h1>Belajar ReactJS</h1>
        <p className="p">Dokumentasi React kurang masuk akal utk pemula, menurut pak sandhika galih!</p>
        <p className="p">Pemula yg sdh paham JavaScript, tapi blm pernah menggunakn React (Frontend Framework).</p>
        <h2>Dokumentasi React</h2>
        <a href="https://react.dev/learn" target="_blank" type="button" className="btn">Informasi lebih lanjut</a>
        <h2>Dokumentasi React Berbahasa Indonesia</h2>
        <a href="https://id.react.dev/learn" target="_blank" type="button" className="btn">Informasi lebih lanjut</a>
        <h2>Belajar Pendahuluan React Disarankn Di Dokumentasi NextJS</h2>
        <a href="https://nextjs.org/learn/react-foundations/rendering-ui" target="_blank" type="button" className="btn">Informasi lebih lanjut</a>
        <h2>Apa Itu React</h2>
        <ul className="listDisc">
            <li>Library JavaScript utk membuat antarmuka pengguna (UI) yg interaktif.</li>
            <li>Antarmuka pengguna adalah elemn pd layar yg dpt dilihat & berinteraksi dgn pengguna.</li>
            <li>Disbt library karena menyediakn fungsi2 utk membangun UI, tapi lebih leluasa utk developer utk menggunakn fungsinya.</li>
            <li>Relatif un-opinionated (cara menggunaknnya tdk terlalu ketat).</li>
            <li>Menyebabkn ekosistem react sangat berkembang.</li>
            <li>Tools pihak ketiga react banyak sekali.</li>
        </ul>
        <h2>Sejarah React</h2>
        <ul className="listDisc">
            <li>Dibuat tahun 2013 oleh Jordan Walke (Software Engineer Facebook).</li>
            <li>Dibuat karena Facebook semakin besar (FB Ads, Chat, integrasi Instagram, Mobile App) sehingga UI harus semakin mdh dikelola.</li>
            <li>Disbt react, karena fitur utamanya adalah 'reactive', yg artinya kemampuan utk bereaksi/merespon secara dinamis ketika ada interaksi atau perubahan data.</li>
            <li>Saat ini tim pengembang react adalah software engineer dari Meta, Vercel & kontributor dari seluruh dunia.</li>
            <li>Sdh diunduh sebanyak 19,3 juta kali di NPM & memiliki 200 ribu lebih star di GitHub.</li>
        </ul>
        <h2>Dari JavaScript Ke React</h2>
        <h2>Me-render Antarmuka</h2>
        <p className="p">Bagaimna browser menginterpretasikn kode kita utk menghasilkn UI yg interaktif.</p>
        <img src="/img/DOMtree.PNG" className="p lg:w-[50%]" alt="DOMtree.PNG"/>
        <h2>DOM (Document Object Model)</h2>
        <p className="p">Representasi objek dari elemn HTML pd halaman web.</p>
        <img src="/img/DOM.PNG" className="p lg:w-[50%]" alt="DOM.PNG"/>
        <h2>DOM Manipulation</h2>
        <p className="p">Tambahkn H1 dgn teks 'Belajar React bareng WPU' didlm div ber-id 'app', menggunakn JavaScript.</p>
        <img src="/img/StrukturHTML.PNG" className="p lg:w-[50%]" alt="StrukturHTML.PNG"/>
        <h2>DOM Manipulation</h2>
        <p className="p">Tambahkn H1 dgn teks 'Belajar React bareng WPU' dgn JavaScript.</p>
        <img src="/img/JsDomManipulation.PNG" className="p lg:w-[50%]" alt="JsDomManipulation.PNG"/>
        <h2>HTML VS DOM</h2>
        <p className="p">Tampilan antarmuka.</p>
        <img src="/img/HtmlVsDom.PNG" className="p lg:w-[50%]" alt="HtmlVsDom.PNG"/>
        <p className="p">Perbedaan kode awl & setelah dilakukn manipulasi DOM.</p>
        <img src="/img/HtmlVsDom2.PNG" className="p lg:w-[50%]" alt="HtmlVsDom2.PNG"/>
        <h2>Manipulasi DOM Menggunakn JavaScript</h2>
        <ul className="listDisc">
            <li>HTML merepresentasikn konten halaman awal.</li>
            <li>DOM merepresentasikn konten halaman yg telah diperbaharui.</li>
            <li>Mengubah DOM menggunakn JavaScript 'polos' memang terlihat 'sakti', tapi menulisnya cukup 'ribet'.</li>
            <li>Ini yg harus ditulis ketika ingin menambahkn 1 buah h1.</li>
            <li><img src="/img/JsDomManipulation2.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="JsDomManipulation2.PNG"/></li>
            <li>Dgn menggunakn cara penulisan tdi, waktu yg dibutuhkn akan lebih banyak.</li>
            <li>Developer akan menghabiskn wakktu menulis instruksi mengenai bagaimna sesuatu dilakukn.</li>
            <li>Akan lebih baik jika kita bisa menuliskn apa yg harus dilakukn, & biarkn komputer yg memikirkn bagaimna-nya.</li>
            <li>Hal itu disbt dgn 'imparative' & 'declarative' programming.</li>
        </ul>
        <h2>Imparative & Declarative Programming</h2>
        <ul className="listDisc">
            <li>Imparative programming, menuliskn langkah demi langkah bagaimna sesuatu harus dilakukn.</li>
            <li>Declarative programming, menuliskn apa yg akan dihasilkn.</li>
            <li>React merupakn sebuah UI Library yg declarative!</li>
        </ul>
        <h2>Memulai React</h2>
        <ul className="listDisc">
            <li>Utk menggunakn react dlm projek kita, kita butuh 2 skrip react yg bisa kita panggil lwt unpkg.com (CDN).</li>
            <li>React, sbg library utama.</li>
            <li>React-DOM, agar bisa menggunakn method2 utk manipulasi DOM.</li>
            <li><img src="/img/ReactCDN.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="ReactCDN.PNG"/></li>
        </ul>
        <h2>Coba React CDN</h2>
        <CobaReactCDN/>
        <h2>Menyiapkn Aplikasi</h2>
        <ul className="listDisc">
            <li>Utk menyiapkn aplikasi react pd halamn kita, kita butuh method <b>ReactDom.createRoot()</b> yg diambil dari package <b>react-dom</b>.</li>
            <li>Method tsb digunakn sbg wadah utk aplikasi.</li>
            <li>Kita jga butuh method <b>render</b> utk menampilkn elemn h1.</li>
            <li><img src="/img/SintaksReact.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="SintaksReact.PNG"/></li>
        </ul>
        <h2>Method .render()</h2>
        <ul className="listDisc">
            <li>Method .render(), parameter didlmnya harus berupa JSX</li>
            <li>Secara default browser tdk mengenali JSX.</li>
            <li>Kita butuh sebuah compiler yg dpt menerjemahkn JSX jdi sintaks JavaScript biasa.</li>
            <li>Kita akan menggunakn <b>babel</b> sbg penerjemahnya.</li>
        </ul>
        <h2>Menambahkn babel (babeljs.io)</h2>
        <ul className="listDisc">
            <li>Tambahkn skrip babel pd projek kita lwt unpkg (CDN).</li>
            <li>Jgn lupa, utk mengubah type pd tag script menjdi "text/babel" utk menginformasikn pd babel kita akan mengubah JSX menjdi JavaScript.</li>
        </ul>
        <h2>Membandingkn JavaScript Vanilla Dgn React</h2>
        <p className="p">Vanilla JavaScript</p>
        <img src="/img/JsVsJsx.PNG" className="p lg:w-[50%]" alt="JsVsJsx.PNG"/>
        <p className="p">React</p>
        <img src="/img/JsVsJsx2.PNG" className="p lg:w-[50%]" alt="JsVsJsx2.PNG"/>
        <h2>JSX (JavaScript XML)</h2>
        <ul className="listDisc">
            <li>JSX adalah ekstensi sintaks utk JavaScript yg dpt mendeskripsikn UI dgn sintaks sprti HTML.</li>
            <li>Meskipun masih ada cara lain utk membuat komponen, kebanyakn developer React menggunakn JSX.</li>
            <li>Sintaks JSX terlihat sprti HTML, tetapi lebih strict dlm penulisannya & bisa menampilkn informasi yg dinamis.</li>
            <li>Utk aturan penulisannya, kita harus ingat 3 aturan JSX.</li>
            <li><a href="https://react.dev/learn/writing-markup-with-jsx" target="_blank" type="button" className="btn">Informasi lebih lanjut</a></li>
        </ul>
        <h2>1. Harus Selalu Mengembalikn Satu Elemn</h2>
        <p className="p">Jika ingin mengembalikn lebih dari satu elemn, elemn yg banyak itu harus dibungkus dgn elemn (div) lgi, agar membuat menjdi satu komponen!</p>
        <p className="p">Atau bisa dibungkus dgn JSX fragment (&lt;&gt;...&lt;/&gt;)!</p>
        <img src="/img/JSXfragment.PNG" className="p lg:w-[50%]" alt="JSXfragment.PNG"/>
        <h2>2. Harus Selalu Tutup Semua Tagnya</h2>
        <p className="p">Biarpun ada tag yg tdk ada tag penutupnya, maka harus menggunakn self closing! Contohnya : (&lt;br&gt;, &lt;img&gt;, &lt;hr&gt;, &lt;input&gt;).</p>
        <img src="/img/JSXfragment.PNG" className="p lg:w-[50%]" alt="JSXfragment.PNG"/>
        <h2>3. Harus Gunakn camelCase Utk Atribut</h2>
        <p className="p">Ada atribut di HTML yg berubah nama di JSX, yaitu <b>class</b> menjdi <b>className</b>!</p>
        <p className="p">Ini terjdi, karena keyword 'class' jga dipakai oleh JSX, makanya atribut class di HTML dirubah namanya di JSX!</p>
        <img src="/img/AtributcamelCase.PNG" className="p lg:w-[50%]" alt="AtributcamelCase.PNG"/>
        <h2>Pre-requisite Sebelum Belajar React</h2>
        <h2>Materi Yg Harus Dikuasai Sblmnya</h2>
        <ul className="listDisc">
            <li>HTML & CSS.</li>
            <li>JavaScript Fundamentals.</li>
            <li>DOM.</li>
            <li>Modern JavaScript (ES6).</li>
            <li>Git & CLI (Command Line Interface).</li>
            <li>Package Manager (NodeJS + NPM).</li>
        </ul>
        <h2>Modern JavaScript (ES6)</h2>
        <ul className="listDisc">
            <li>ES6 Variables (let & const).</li>
            <li>Functions & Arrow Functions.</li>
            <li>Objects & Classes.</li>
            <li>Array & Array Methods.</li>
            <li>Destructuring.</li>
            <li>Template Literals.</li>
            <li>Ternary Operators.</li>
            <li>ES Modules & Import/Export Syntax (Module System).</li>
        </ul>
        <h2>Code Editor Setup</h2>
        <ul className="listDisc">
            <li>Code Editor : VS Code.</li>
            <li>Linter : ESLint.</li>
            <li>Code Formatter : Prettier.</li>
            <li>Browser Extention : React Developer Tools.</li>
        </ul>
        <h2>Konsep Utama Pd React</h2>
        <ul className="listDisc">
            <li>Components.</li>
            <li>Props.</li>
            <li>State.</li>
        </ul>
        <h2>Membuat UI Menggunakn Komponen</h2>
        <ul className="listDisc">
            <li>UI bisa dipecah menjdi bagian2 kecil yg disbt dgn komponen.</li>
            <li>Dgn komponen kita bisa membuat potongan kode yg mandiri & bisa digunakn kembali.</li>
            <li>Bisa dianggap sbg blok2 LEGO, dmna bisa menyusun potongan2 kecil utk membuat struktur yg lebih besar.</li>
            <li>Jika ingin mengubah sebuah elemn pd UI, hanya perlu mengubah komponennya saja.</li>
        </ul>
        <h2>Contoh Komponen</h2>
        <img src="/img/Component.PNG" className="p lg:w-[50%]" alt="Component.PNG"/>
        <h2>Membuat Komponen</h2>
        <ul className="listDisc">
            <li>Komponen pd React pd dsrnya adalah function pd JavaScript.</li>
            <li>Nama function ditulis dgn diawali dgn huruf kapital.</li>
            <li>Function mengembalikn elemn UI yg akan dijdikn komponen, & ditulis dgn JSX</li>
            <li>Dipanggil sbg tag HTML saat di-render.</li>
            <li><img src="/img/MembuatKomponen.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="MembuatKomponen.PNG"/></li>
        </ul>
        <h2>Komponen Bersarang</h2>
        <ul className="listDisc">
            <li>Sebuah aplikasi biasanya didlmnya terdpt banyak komponen.</li>
            <li>Kita bisa menyimpan sebuah komponen didlm komponen lain.</li>
            <li>Misalnya kita mau memasukkan komponen Header tdi ke dlm komponen HomePage.</li>
            <li>Buat function utk setiap komponen yg akan dibuat.</li>
            <li><img src="/img/KomponenBersarang.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="KomponenBersarang.PNG"/></li>
        </ul>
        <KomponenBersarang/>
        <h2>Menggunakn Kembali Komponen Yg Pernah Dibuat</h2>
        <ul className="listDisc">
            <li>Kita bisa menggunakn komponen berulang-ulang dgn menuliskn tagnya kembali.</li>
            <li><img src="/img/Reusable.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="Reusable.PNG"/></li>
            <li><Reusable/></li>
            <li>Bagaimna jika kita ingin menggunakn komponen yg sama tetapi informasi didlmnya beda, kita gunakn yg namanya 'props'.</li>
        </ul>
        <h2>Menampilkn Data Menggunakn Props</h2>
        <ul className="listDisc">
            <li>Didlm HTML Biasa, kita bisa menggunakn atribut utk mengubah perilaku dari sebuah elemn.</li>
            <li>Sprti contohnya atribut src didlm elemn img, bisa mengubah sumber gambar yg akan ditampilkn.</li>
            <li>Mirip sprti itu, kita jga bisa mengirimkn properti sbg informasi utk sebuah komponen, yg disbt dgn <b>props</b>.</li>
            <li>Props tsbt ditangkap sbg objek saat komponen dibuat.</li>
        </ul>
        <h2>Menampilkn Tulisan Yg Berbeda Utk &lt;Header /&gt;</h2>
        <img src="/img/Props.PNG" className="p lg:w-[50%]" alt="Props.PNG"/>
        <Pr0ps/>
        <h2>Refactor Props</h2>
        <ul className="listDisc">
            <li>Bisa gunakn destructuring, ternary operator.</li>
            <li><img src="/img/RefactorProps.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="RefactorProps.PNG"/></li>
            <li><RefactorPr0ps/></li>
        </ul>
        <h2>Menampilkn Elemn Menggunakn Pengulangan</h2>
        <ul className="listDisc">
            <li>Sangat umum ketika ingin menampilkn banyak data menggunakn pengulangan.</li>
            <li>Salah satu caranya adalah dgn menggunakn method milik array.</li>
            <li>Utk memanipulasi data & menampilkn elemn UI yg identik secara style, tapi berbeda informasinya.</li>
            <li>Utk sbg contoh, akan menggunakn array.map()</li>
            <li><img src="/img/LoopingElmntArray.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="LoopingElmntArray.PNG"/></li>
            <li><LoopingElmnArray/></li>
        </ul>
        <h2>Unique Key</h2>
        <ul className="listDisc">
            <li>Warning yg menjlskn bahwa ada prop key yg hilang.</li>
            <li>Ini dikarenakn React butuh sesuatu utk menandai sebuah elemn dgn nilai yg unik, karena React harus tau elemn mna yg terjdi perubahan.</li>
            <li>Sebaiknya gunakn sesuatu yg sdh bisa dipastikn unik, contohnya menggunakn UUID.</li>
        </ul>
        <h2>Menambahkn Interaktivitas Dgn State</h2>
        <ul className="listDisc">
            <li>Banyak hal dihlmn web bisa berubah karena ada interaksi yg dilakukn oleh user.</li>
            <li>Pd React, data yg berubah seiring waktu dsbt dgn <b>State</b>.</li>
            <li>Kita bisa menambahkn State utk komponen mnapun, & diubah ketika kita butuhkn.</li>
            <li>Utk menambahkn Interaktivitas pd elemn, React menggunakn State & jga Event Handler.</li>
        </ul>
        <h2>State & Hooks</h2>
        <ul className="listDisc">
            <li>Misalnya akan membuat tombol yg jika diklik, akan menambahkn jumlah angka sesuai dgn berapa kali tombol itu diklik.</li>
            <li>React punya serangkaian function yg disbt dgn <b>Hooks</b>, yg memungkinkn kita menambahkn logic pd komponen kita.</li>
            <li>Salah satu Hooks yg bisa digunakn utk mengelola State adalah <b>setState()</b>, yg mengembalikn nilai berupa <b>array</b>, & bisa kita akses menggunakn teknik <b>destructuring</b>.</li>
            <li>Elemn pertama pd array adalah nilai Statenya, & elemn kedua merupakn function utk mengubah nilainya.</li>
            <li>Nama functionnya boleh apa saja, tapi biasanya diawali dgn <b>set</b> lalu nama nilai Statenya.</li>
            <li><img src="/img/State&Hooks.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="State&Hooks.PNG"/></li>
            <li>Kita jga bisa memberi nilai awl pd nilai Statenya, dgn mengisi argumen pd useState().</li>
            <li><img src="/img/State&Hooks2.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="State&Hooks2.PNG"/></li>
        </ul>
        <h2>State Updater Function</h2>
        <ul className="listDisc">
            <li>Utk menjlnkn function yg mengubah statenya, kita bisa panggil didlm sebuah function lain didlm komponen kita.</li>
            <li>Misalnya mau mengubah nilai likes agar bertambah satu setiap tombol diklik, & akan melakuknnya didlm function handleClick().</li>
            <li><img src="/img/StateUpdaterFunction.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="StateUpdaterFunction.PNG"/></li>
        </ul>
        <h2>Event Handler</h2>
        <ul className="listDisc">
            <li>Terakhir, tinggal membuat tombol utk menangani eventnya.</li>
            <li>Jgn lupa, menulis nama event harus menggunakn camelCase.</li>
            <li>Tampilkn data likes sbg teks didlm tombolnya</li>
            <li><img src="/img/EventHandler.PNG" className="inline-block w-[430px] lg:w-[50%]" alt="EventHandler.PNG"/></li>
        </ul>
        <h2>Hasil Akhir</h2>
        <img src="/img/HasilAkhir.PNG" className="p lg:w-[50%]" alt="HasilAkhir.PNG"/>
        <Likes/>
        <h2>Apa Selanjutnya?</h2>
        <ul className="listDisc">
            <li>Bagaimna React bekerja?</li>
            <ul className="listCircle">
                <li>Render & Commit?</li>
                <li>Virtual DOM?</li>
            </ul>
            <li>Bagaimna mengelola State yg lebih kompleks?</li>
            <li>Bagaimna menggunakn Context?</li>
            <li>Memahami apa itu Lifecycle?</li>
            <li>Bagaimna menggunakn Hooks yg lebih kompleks?</li>
            <li>...</li>
        </ul>
        <h2>Latihan Simple Counter</h2>
        <Counter/>
        <h2>Latihan Complex Counter</h2>
        <Counter2/>
    </main>}