
import ItemList from '../componets/ItemList.jsx';

export default function Home({
  items,
  selectedCategory,
  onCategoryChange,
  favoriteIds,
  onToggleFavorite,
}) {
  return (
    <main>
      <p>This is my CITC 2375 semester project.</p>

      <label htmlFor="category-filter">Filter games by genre:</label>

      <select
        id="category-filter"
        value={selectedCategory}
        onChange={onCategoryChange}
      >
        <option value="">All Genres</option>
        <option value="survival horror">Survival Horror</option>
        <option value="gacha">Gacha</option>
        <option value="colony sim">Colony Simulation</option>
        <option value="management simulation">Management Simulation</option>
        <option value="deck builder">Deck Builder</option>
        <option value="moba">MOBA</option>
      </select>

      <ItemList
        items={items}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </main>
  );
}