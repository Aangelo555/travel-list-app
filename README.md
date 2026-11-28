# My Travel List

A packing list web app built with React for C304 Cloud Application Development at Republic Polytechnic.

You can add the things you need to pack, tick them off as you pack them, remove them, and search through your list. The footer keeps track of how much you've packed so far.

**Live site:** [travel-list-app-pi.vercel.app](https://travel-list-app-pi.vercel.app)

## Features

- **Add items** with a quantity and a description
- **Mark as packed** by ticking the checkbox, which crosses the item out
- **Delete items** you don't need anymore
- **Search** to quickly find an item in your list
- **Packing stats** that show the total items, how many are packed, and the percentage done
- Works on both desktop and mobile

## Built with

- React (useState, props, components)
- JavaScript
- CSS
- Deployed on Vercel

## Components

| Component | What it does |
|---|---|
| `App` | Holds the items list in state and has the add, delete and toggle functions |
| `Logo` | The page title |
| `Form` | Lets the user type an item and pick a quantity, then sends it up to App |
| `PackingList` | Shows the list and has the search bar |
| `Item` | One row with a checkbox, the item text and a delete button |
| `Stats` | Works out and shows the packing progress |

## Running it locally

```bash
git clone https://github.com/Aangelo555/travel-list-app.git
cd travel-list-app
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Credits

- Starter code from the C304 lesson materials
- Hero photo from [Unsplash](https://unsplash.com)

Made by Angelo Howe De Leon