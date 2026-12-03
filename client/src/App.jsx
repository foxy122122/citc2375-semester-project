import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import Header from './componets/Header.jsx';
import Home from './views/Home.jsx';
import About from './views/About.jsx';
import AddItem from './views/AddItem.jsx';
import './App.css';
import { loadItems } from './api';

export default function App() {
    const [selectedCategory, setSelectedCategory] =
        useState(() => {
            return localStorage.getItem(
                'myProject.selectedCategory'
            ) || '';
        });

    const [items, setItems] = useState([]);
const [isLoading, setIsLoading] = useState(true);
const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
    async function load() {
        try {
            const seedItems = await loadItems();
            setItems(seedItems);
            setErrorMessage('');
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Unable to load games.'
            );
        } finally {
            setIsLoading(false);
        }
    }

    load();
    }, []);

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
    const categories = [...new Set(items.map(game => game.type))];

    return (
    <>
        <Header />

        {isLoading && <p role="status">Loading games...</p>}

        {errorMessage && (
            <p role="alert">Error: {errorMessage}</p>
        )}

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            items={filteredItems}
                            categories={categories}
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