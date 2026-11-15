import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import Header from './componets/Header.jsx';
import Home from './views/Home.jsx';
import About from './views/About.jsx';
import AddItem from './views/AddItem.jsx';
import { games as initialItems } from './data.js';
import './App.css';

export default function App() {
    const [selectedCategory, setSelectedCategory] =
        useState(() => {
            return localStorage.getItem(
                'myProject.selectedCategory'
            ) || '';
        });

    const [items, setItems] = useState(initialItems);

    const [favoriteIds, setFavoriteIds] = useState(() => {
        const saved = localStorage.getItem(
            'myProject.savedFavoriteIds'
        );

        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(
            'myProject.savedFavoriteIds',
            JSON.stringify(favoriteIds)
        );
    }, [favoriteIds]);

    function handleCategoryChange(event) {
        const category = event.target.value;

        setSelectedCategory(category);
        localStorage.setItem(
            'myProject.selectedCategory',
            category
        );
    }

    function handleToggleFavorite(itemId) {
        setFavoriteIds(currentIds =>
            currentIds.includes(itemId)
                ? currentIds.filter(id => id !== itemId)
                : [...currentIds, itemId]
        );
    }

    const filteredItems =
        selectedCategory === ''
            ? items
            : items.filter(
                game => game.type === selectedCategory
            );

    return (
        <>
            <Header />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            items={filteredItems}
                            selectedCategory={selectedCategory}
                            onCategoryChange={handleCategoryChange}
                            favoriteIds={favoriteIds}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    }
                />
                <Route path="/about" element={<About />} />
                <Route
                    path="/add"
                    element={<AddItem items={items} setItems={setItems} />}
                />
            </Routes>
        </>
    );
}