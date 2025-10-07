import React, { Component } from "react";
import ReactPlayer from 'react-player'
import { NavLink } from 'react-router-dom';

export class Home extends Component {
    render() {
        return (
            <div className="homeWrapper">
                 {/* 
                    https://www.npmjs.com/package/react-player 
                        https://www.freepik.com/free-video/sun-shining-through-trees-forest-morning-late-summer_477476
                        https://www.freepik.com/free-video/dense-clouds-mountain-valley-sunset_1741881
                    */}

                <div className="homeVideoWrapper">
                    <ReactPlayer 
                    playing url={"./videos/videoloop.mp4"}
                    loop={true}
                    muted={true} />
                    <h1 class="title">One of the weather websites of all time</h1>
                </div>
                <p className="centered">
                    Video by <a href="https://www.freepik.com/free-video/dense-clouds-mountain-valley-sunset_1741881">Addictive Stock</a> & <a href="https://www.freepik.com/free-video/sun-shining-through-trees-forest-morning-late-summer_477476">freepik</a>
                </p>

                <div className="homeContent">
                    <div className="homeCard fullWidth">
                        <h2>Weather</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil delectus non nisi maxime, quidem laboriosam perspiciatis. Blanditiis quasi et maiores praesentium repudiandae necessitatibus magnam dolore laboriosam sint velit pariatur nisi quia commodi porro nulla eos voluptatibus aperiam delectus ut, nesciunt, numquam esse adipisci dolorem doloribus. Eum delectus praesentium officiis unde.</p>
                        <NavLink to="/weather">Check the current weather</NavLink>
                        <img className="homeCardImage" src="./images/Untitled-1.webp" width="1300" />
                    </div>
                    <div className="homeCard halfWidth">
                        <h2>Climate</h2>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptates saepe quaerat accusamus assumenda possimus sed esse ab amet iure nostrum? Minus perspiciatis molestiae illo quas. Recusandae corporis deleniti quos saepe laudantium. Nisi asperiores neque eius ipsum, beatae a. Quisquam voluptas tenetur ducimus quasi facilis fugit! Similique iure in sed nisi!</p>
                        <NavLink to="/climate">Read more about climate</NavLink>
                        <img className="homeCardImage" src="./images/Untitled-2.webp" width="1300" />
                        </div>
                    <div className="homeCard halfWidth">
                        <h2>About</h2>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptates saepe quaerat accusamus assumenda possimus sed esse ab amet iure nostrum? Minus perspiciatis molestiae illo quas. Recusandae corporis deleniti quos saepe laudantium. Nisi asperiores neque eius ipsum, beatae a. Quisquam voluptas tenetur ducimus quasi facilis fugit! Similique iure in sed nisi!</p>
                        <NavLink to="/about">Read more about us</NavLink>
                        <img className="homeCardImage" src="./images/Untitled-3.webp" width="1300" />
                        </div>
                </div>

                <div className="siteBanner homeBanner"></div>
            </div>
        )
    }
}

export default Home;