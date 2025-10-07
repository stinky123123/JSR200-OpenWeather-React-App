import React, { Component } from "react";

export class About extends Component {
    render() {
        return (
                <div className="aboutWrapper">
                    <div className="siteBanner aboutBanner"><h1>About</h1></div>
                    <div className="aboutContent">
                        <div className="aboutSection">
                            <h2>Images</h2>
                            <p><strong>All images used on this website are from Unsplash, under the <a target="_blank" href="https://unsplash.com/license">unsplash.com/license</a>.</strong></p>
                            <div className="aboutCard">
                                <p><i className="fa-solid fa-square-check"></i> All images can be downloaded and used for free</p>
                                <p><i className="fa-solid fa-square-check"></i> Commercial and non-commercial purposes</p>
                                <p><i className="fa-solid fa-square-check"></i> No permission needed (though attribution is appreciated!)</p>
                            </div>
                        </div>
                        <hr />
                        <div className="aboutSection">
                            <h3>Backgrounds and banners</h3>
                            <p>Background image: <a target="_blank" href="https://unsplash.com/photos/cloudy-sky-8P-uQaTd8rw">Cloudy sky</a> by Rodion Kutsaiev</p>
                            <p>Home banner: <a target="_blank" href="https://unsplash.com/photos/a-body-of-water-surrounded-by-trees-and-a-bridge-XqWpgVTcpTk">A body of water surrounded by trees and a bridge</a> by Leo_Visions</p>
                            <p>Weather banner: <a target="_blank" href="https://unsplash.com/photos/cumulus-clouds-Pe1Ol9oLc4o">cumulus clouds</a> by Daoudi Aissa</p>
                            <p>Climate banner: <a target="_blank" href="https://unsplash.com/photos/tilt-shift-lens-photography-of-pink-petaled-flowers-md8wXMunxCs">tilt shift lens photography of pink petaled flowers</a> by 동석 김</p>
                            <p>Climate image 1: <a target="_blank" href="https://unsplash.com/photos/three-windmill-on-green-field-tJ1uvdf68e0">Windmills In A Field</a> by Priscilla Du Preez 🇨🇦</p>
                            <p>Climate image 2: <a target="_blank" href="https://unsplash.com/photos/-J_bv7qt4Mw">Landsat View of Honolulu Area.</a> by USGS</p>
                            <p>Climate image 3: <a target="_blank" href="https://unsplash.com/photos/rainbow-over-green-grass-field-BgFOMcg4HNs">Nordjyyland nearby Skagen</a> by Gerhard Kupfer</p>
                            <p>About banner: <a target="_blank" href="https://unsplash.com/photos/a-kitchen-counter-with-a-napkin-and-a-pen-on-it-_3yOqmFjE8I">a kitchen counter with a napkin and a pen on it</a> by Marc Pell</p>
                            <br />
                            <h3>Dynamic weather images</h3>
                            <p>01d: <a target="_blank" href="https://unsplash.com/photos/white-cloud-sky-lNxMcE8mvIM">white cloud sky</a> by Kumiko SHIMIZU</p>
                            <p>01n: <a target="_blank" href="https://unsplash.com/photos/starry-night-wallpaper-9sxeKzuCVoE">starry night wallpaper</a> by Gregoire Jeanneau</p>
                            <p>02d: <a target="_blank" href="https://unsplash.com/photos/a-small-village-on-top-of-a-hill-hj4TozHRjVg">a small village on top of a hill</a> by Michele Martinelli</p>
                            <p>02n: <a target="_blank" href="https://unsplash.com/photos/time-lapse-photograph-of-grass-field-LcmkJFtMs9E">time-lapse photograph of grass field</a> by Coline Beulin</p>
                            <p>03d: <a target="_blank" href="https://unsplash.com/photos/landscape-photography-of-rock-formation-near-body-of-water-JCthE2gJZLk">landscape photography of rock formation near body of water</a> by Dan Gold</p>
                            <p>03n: <a target="_blank" href="https://unsplash.com/photos/a-person-on-a-snowboard-in-the-air-yrUgOJ-VEvg">a person on a snowboard in the air</a> by Erick Chévez</p>
                            <p>04d: <a target="_blank" href="https://unsplash.com/photos/a-green-field-under-a-cloudy-blue-sky-HlTIv8HinBU">a green field under a cloudy blue sky</a> by Nick Fewings</p>
                            <p>04n: <a target="_blank" href="https://unsplash.com/photos/a-plane-flying-through-a-cloudy-blue-sky-ahQDRTIzhSM">A plane flying through a cloudy blue sky</a> by a l</p>
                            <p>09d: <a target="_blank" href="https://unsplash.com/photos/raindrops-TdPQp3fjzOw">raindrops</a> by Jose Fontano</p>
                            <p>09n: <a target="_blank" href="https://unsplash.com/photos/dew-drops-on-glass-panel-bWtd1ZyEy6w">dew drops on glass panel</a> by Valentin Müller</p>
                            <p>10d: <a target="_blank" href="https://unsplash.com/photos/a-wooden-bench-with-rain-falling-down-on-it-8yt8kBuEqok">a wooden bench with rain falling down on it</a> by Liv Bruce</p>
                            <p>10n: <a target="_blank" href="https://unsplash.com/photos/a-car-driving-in-the-rain-at-night-lqSVdnmI-J4">A car driving in the rain at night</a> by Michał Robak</p>
                            <p>11d: <a target="_blank" href="https://unsplash.com/photos/lightning-strike-on-body-of-water-1cJXplTxrmI">lightning strike on body of water</a> by Raychel Sanner</p>
                            <p>11n: <a target="_blank" href="https://unsplash.com/photos/a-lightning-bolt-is-seen-in-the-night-sky-wD5_RRD8bgM">a lightning bolt is seen in the night sky</a> by Patrick Nguyen</p>
                            <p>13d: <a target="_blank" href="https://unsplash.com/photos/photo-of-beige-concrete-3-storey-building-with-snow-1sIfxuVvO9w">photo of beige concrete 3-storey building with snow</a> by Mihai Surdu</p>
                            <p>13n: <a target="_blank" href="https://unsplash.com/photos/brown-wooden-framed-wall-decor-cbOgtT3iLtM">brown wooden framed wall decor</a> by Steven Wright</p>
                            <p>50d: <a target="_blank" href="https://unsplash.com/photos/silhouette-of-mountains-during-daytime-dTSaC-S-7fs">silhouette of mountains during daytime</a> by Ricardo Gomez Angel</p>
                            <p>50n: <a target="_blank" href="https://unsplash.com/photos/bare-tree-under-orange-sunset-j6Owh7NaQmM">bare tree under orange sunset</a> by HARALD PLIESSNIG</p>
                        </div>
                    </div>
                    <div className="siteBanner homeBanner"></div>
                </div>
        )
    }
}

export default About;