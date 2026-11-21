
function getItemsById(id) {
  return games.find(game => game.id === id);
}
function getItemsByType(type) {
  return games.filter(game => game.type === type);
}
function itemcount() {
  for (let i = 0; i < games.length; i++) {
    if (games[i].type === "notAdded") {
      return i;
    }
  }
}
function ratingSummary() {
    const ratedItems = games.filter(game => typeof game.rating === "number");
    const totalRating = ratedItems.reduce((sum, game) => sum + game.rating, 0);
    const averageRating = ratedItems.length ? totalRating / ratedItems.length : 0;
    return { totalRating, averageRating, ratedItemCount: ratedItems.length };
}
  const parsedItems = JSON.parse(JSON.stringify(games));
  console.log(parsedItems[0].name);
Object.assign(globalThis, { games, getItemsById, getItemsByType, ratingSummary, itemcount });