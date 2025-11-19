import React from 'react';
import MenuItem from './components/MenuItem';
import { mainCourses, desserts } from './data/menuItems';
import './styles/App.css';

const App = () => {
    return (
        <div className="app">
            <header>
                <h1>Restaurant Name</h1>
                <p>Delicious Food, Made Fresh Daily</p>
            </header>
            <main>
                <section>
                    <h2>Main Courses</h2>
                    {mainCourses.map((item) => (
                        <MenuItem key={item.name} {...item} />
                    ))}
                </section>
                <section>
                    <h2>Desserts</h2>
                    {desserts.map((item) => (
                        <MenuItem key={item.name} {...item} />
                    ))}
                </section>
            </main>
            <footer>
                <p>Total Menu Items: {mainCourses.length + desserts.length}</p>
                <p>Open Daily: 11 AM - 10 PM</p>
                <p>Contact: (123) 456-7890</p>
                <p>© 2025 Restaurant Name</p>
            </footer>
        </div>
    );
};

export default App;
