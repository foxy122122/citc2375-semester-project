
import ItemList from '../componets/ItemList.jsx';

const categoryLabels = {
  'survival horror': 'Survival Horror',
  gacha: 'Gacha',
  'colony sim': 'Colony Simulation',
  'management simulation': 'Management Simulation',
  'deck builder': 'Deck Builder',
  moba: 'MOBA',
};

export default function Home({
  items,
  categories,
  selectedCategory,
  onCategoryChange,
  favoriteIds,
  onToggleFavorite,
}) {
  const categoryOptions = [
    ...new Set([
      ...categories,
      ...(selectedCategory ? [selectedCategory] : []),
    ]),
  ];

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
        {categoryOptions.map((category) => (
          <option key={category} value={category}>
            {categoryLabels[category] || category}
          </option>
        ))}
      </select>

      <ItemList
        items={items}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </main>
  );
}