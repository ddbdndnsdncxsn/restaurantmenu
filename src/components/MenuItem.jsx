import React from 'react';

const MenuItem = ({ name, category, price, description, isVegetarian }) => {
    return (
        <div className="menu-item">
            <h3>{name}</h3>
            <p className="category">{category}</p>
            <p className="description">{description}</p>
            <p className="price">€{price.toFixed(2)}</p>
            {isVegetarian && <span className="vegetarian-badge">Vegetarian</span>}
        </div>
    );
};

export default MenuItem;
