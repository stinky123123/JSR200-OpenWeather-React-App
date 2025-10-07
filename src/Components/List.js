import React, { Component } from "react";
import { Link } from "react-router-dom";
import Searchform from './searchform';

export class List extends Component {
    render() {

        const platsLista = [
            {
                'cityName': 'Oslo',
                'city': 'Oslo, NO',
            },
            {
                'cityName': 'Stockholm',
                'city': 'Stockholm, SE',
            },
            {
                'cityName': 'Copenhagen',
                'city': 'Copenhagen, DK',
            },
            {
                'cityName': 'London',
                'city': 'London, GB',
            },
            {
                'cityName': 'Paris',
                'city': 'Paris, FR',
            },
            {
                'cityName': 'Berlin',
                'city': 'Berlin, DE',
            },
        ]

        return (
                <div className="listContent">
                    <h1>Cities</h1>
                    <div className="mobileHidden">
                        <Searchform />
                    </div>
                    {platsLista.map((item,key) =>
                        <p key={key}><Link to={`/weather/${item.city}`}>{item.cityName}</Link></p>
                    )}

                </div>
        )
    }
}

export default List;