# citc2375-semester-project

## Project Deployment

- GitHub Repository: https://github.com/foxy122122/citc2375-semester-project
- Live Site: [citc2375-dfox-project.onrender.com](https://citc2375-dfox-project.onrender.com/)
- Project Topic: Briefly describe what your semester project will be about.
- 

## Planned Data Model

`game_title`
`game_image`
`genre`
`description`
`steam_link`

mabye video later

might even make a game in the browser if i feel like it

## Project Progress

week 1: boiler plate

week 2: basic starting stuff

week 3:***style***

week 4:**even more *style*. and made the code more readable**

week 5: new page for adding. currently does not add. change the color of the naviagtion. added planned features using tables in about

week 6: java script proto type;

week 7: final touch ups for exam

week 8: fall

week 9: added data.js which contains functions and objects used in app.js

week 10: i used grid on the whole thing to see how it looks and i keeping that. the articles themself are now flex boxes but i dont see much change so might turn them back to normal.

week 11: redid the articles system to be more modular. added filter and saving filter aswells as favorites and saving favorites

week 12: react, had to change a ton behind the scense but looks almost the same to everyone else

week 13: more react stuff, added a new thing to the about

week 14: added type script and finally added the 3 other games

## Project Description
Project Description: Explain the purpose of your semester project and the type of items it manages.
this is a collection of games for my semester project.

## Current Features
Features: Describe the React application's functionality, including filtering, favorites, routing, and adding items.

3 games, a about page, a add page that does not save any data, and a java command in the console
Features: Describe the React application's functionality, including filtering, favorites, routing, and adding items.

## Technology
The frontend uses React and TypeScript, with Vite for development and building. The backend uses Node.js and Express to provide the API, while CORS allows the frontend to communicate with it. GitHub hosts the source repository, and Render hosts the deployed frontend and API.

## Local Setup

Run these commands in separate terminals:

Backend: `cd server && npm install && npm start`

Frontend: `cd client && npm install && npm run dev`

Open the address printed by Vite. The API defaults to `http://localhost:3000`.

## API Endpoints
The API provides the following endpoints for checking its status and managing games:

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check whether the API is running. |
| GET | `/api/items` | Retrieve all games. |
| GET | `/api/items/:id` | Retrieve a game by its ID. |
| POST | `/api/items` | Add a game. |
| PUT | `/api/items/:id` | Update a game by its ID. |
| DELETE | `/api/items/:id` | Delete a game by its ID. |

The API uses in-memory storage, so changes are lost when the server restarts.

## Deployment
Deployment: Include the URLs of the public React frontend and Express API and explain the use of VITE_API_URL.

heres the render websites

website\/
https://citc2375-dfox-project.onrender.com/
api\/
https://citc2375-semester-project-api.onrender.com/

## Known Limitation
Known Limitation: Explain that the API uses in-memory storage and that modifications are lost when the server process restarts.

server does not save new stuff after restarting.
