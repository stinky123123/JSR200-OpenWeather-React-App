import React, { useState } from 'react';

/* https://dev.to/webfaisalbd/user-form-in-one-stateobject-in-react-1p52 */
const SearchBar = () => {
    const [Input, setInput] = useState("");

    const handleChange = (e) => {
        setInput(e.target.value);
    };

    return (
        <div className="searchForm">
            <form action={`./#/weather/${Input}`} method="get">
                <input
                    type="search"
                    placeholder='Stockholm, SE'
                    onChange={handleChange}
                    value={Input}/>
                <button type="submit">Search</button>
            </form>
        </div>
    );
};

export default SearchBar;
