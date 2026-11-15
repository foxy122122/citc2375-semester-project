export default function About() {
  return (
    <main className="page about-page">
      <p>This is my CITC 2375 semester project about page.</p>
      <p>
        It exists to solve the problem of the project not being done and to share the games I like.
      </p>
      <p>
        I can only think of two people who would use this: Me as a show of what I learned and my professor as proof I did what he needed me to do.
      </p>

      <table 
        style={{
          margin: '0 auto',
          border: '1px solid white',
          borderCollapse: 'collapse',
          maxWidth: '700px',
          width: '100%',
        }} className="project-table">
        <caption>Project plan</caption>
        <thead>
          <tr>
            <th scope="col">Planned task</th>
            <th scope="col">Priority</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Add games to the collection</th>
            <td>High</td>
            <td>This is the main feature of the project.</td>
          </tr>
          <tr>
            <th scope="row">Add a game to the browser</th>
            <td>Med</td>
            <td>would be nice and will probly happen near the end</td>
          </tr>
          <tr>
            <th scope="row">Remove games from the collection</th>
            <td>Low</td>
            <td>
              Unless a game/dev is revealed to be terrible, this likely will not be
              needed.
            </td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}