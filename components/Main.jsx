import {useState} from "react"
import { ImgSrc } from "../src/src.js"

export default function Main() {
    const [meme,setMeme] = useState({
        topText:"One does not simply",
        bottomText:"Walk into Mordor",
        imageUrl: "/gate.jpg"
    })

    function handleChange(event){
        const {value,name} = event.currentTarget
        setMeme(prevMeme => ({...prevMeme,[name]:value}))
    }

    function randomImg() {
            setMeme(prevMeme => ({
                ...prevMeme,
                imageUrl: `${ImgSrc.wanqiu}?t=${Date.now()}` 
            }))
    }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                    />
                </label>
                <button onClick={randomImg}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}
