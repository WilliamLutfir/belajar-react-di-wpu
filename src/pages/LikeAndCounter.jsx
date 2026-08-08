import Counter from '../components/Counter'
import Counter2 from '../components/Counter2'
import Likes from '../components/Likes'

export default function LikeAndCounter(){
    return <main className="kontainer">
        <h1>Latihan ReactJS</h1>
        <h2>Likes</h2>
        <Likes/>
        <h2>Simple Counter</h2>
        <Counter/>
        <h2>Complex Counter</h2>
        <Counter2/>
    </main>}