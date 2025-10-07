import React, { Component } from "react";

export class Climate extends Component {
    render() {
        return (
                <div className="climateWrapper">
                    <div className="siteBanner climateBanner"><h1>Climate</h1></div>
                    <div className="climateContent">
                        <div className="climateSection fullWidth">
                            <h2>Lorem ipsum dolor sit amet.</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, molestias.</p>
                        </div>
                        <div className="climateSection halfWidth">
                            <h3>Title</h3>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, at. Earum sed hic quia porro totam nesciunt sit, minima adipisci placeat mollitia magni architecto inventore nulla a soluta. Vero doloremque, in voluptatum molestias voluptas reprehenderit asperiores ratione dignissimos at qui? Exercitationem quam vitae error blanditiis beatae nostrum incidunt repudiandae tenetur.</p>
                        </div>
                        <div className="climateSection aboutCard halfWidth">
                            <h3>Title</h3>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, at. Earum sed hic quia porro totam nesciunt sit, minima adipisci placeat mollitia magni architecto inventore nulla a soluta. Vero doloremque, in voluptatum molestias voluptas reprehenderit asperiores ratione dignissimos at qui? Exercitationem quam vitae error blanditiis beatae nostrum incidunt repudiandae tenetur.</p>
                        </div>
                        <div className="climateCardSection">
                            <div className="climateSection thirdWidth">
                                <img className="climateCardImage" src="./images/climate1.webp" width="1300" />
                                <h3>Title</h3>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, at. Earum sed hic quia porro totam nesciunt sit, minima adipisci placeat mollitia magni architecto inventore nulla a soluta. Vero doloremque, in voluptatum molestias voluptas reprehenderit asperiores ratione dignissimos at qui? Exercitationem quam vitae error blanditiis beatae nostrum incidunt repudiandae tenetur.</p>
                            </div>
                            <div className="climateSection thirdWidth">
                                <img className="climateCardImage" src="./images/climate2.webp" width="1300" />
                                <h3>Title</h3>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, at. Earum sed hic quia porro totam nesciunt sit, minima adipisci placeat mollitia magni architecto inventore nulla a soluta. Vero doloremque, in voluptatum molestias voluptas reprehenderit asperiores ratione dignissimos at qui? Exercitationem quam vitae error blanditiis beatae nostrum incidunt repudiandae tenetur.</p>
                            </div>
                            <div className="climateSection thirdWidth">
                                <img className="climateCardImage" src="./images/climate3.webp" width="1300" />
                                <h3>Title</h3>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, at. Earum sed hic quia porro totam nesciunt sit, minima adipisci placeat mollitia magni architecto inventore nulla a soluta. Vero doloremque, in voluptatum molestias voluptas reprehenderit asperiores ratione dignissimos at qui? Exercitationem quam vitae error blanditiis beatae nostrum incidunt repudiandae tenetur.</p>
                            </div>
                        </div>
                    </div>
                    <div className="siteBanner homeBanner"></div>
                </div>
        )
    }
}

export default Climate;