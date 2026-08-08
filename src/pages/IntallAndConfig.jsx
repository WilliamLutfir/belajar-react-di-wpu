export default function IntallAndConfig(){
    return <main className="kontainer">
        <h1>Instalasi & Konfigurasi ReactJS</h1>
        <p className="p">Jika ingin membuat aplikasi React, kita butuh build tool yg bernama <b>vite</b>, yg akan digunakn sbg alat bantu pd proses development, menjlnkn aplikasi React, sampai ke proses build/compile aplikasi React kita, sehingga bisa di deploy ke sebuah server.</p>
        <h2>Vite + ReactJS</h2>
        <p className="p">Utk membuat projek baru Vite + React, gunakan perintah ini diterminal :</p>
        <p className="p text-green-700"><b>npm create vite@latest</b></p><br/>
        <p className="p">Utk menjlnkn server development pd aplikasi React, gunakan perintah ini diterminal :</p>
        <p className="p text-green-700"><b>npm run dev</b></p><br/>
        <p className="p">Utk melakukan build/compile pd aplikasi React yg telah jdi, gunakan perintah ini diterminal :</p>
        <p className="p text-green-700"><b>npm run build</b></p>
        <p className="p"><b>Catatan</b>: Setelah proses build/compile selesai, aplikasi React yg akan dideploy ke server (production), bukan yg ada file berformat JSX lgi, karena browser tdk mengenali file berformat JSX! Aplikasi React yg akan dideploy ke server (production), yg ada didlm folder bernama <b>'dist'</b>!</p>
    </main>}