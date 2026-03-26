# <img src="src/images/logo.png" alt="Movie App Logo" width="40"/> Movie App

This is my first React project! I built a movie app using the TMDB API that lets you browse and discover movies and TV Shows.

---

Check out the live demo here → [Live Demo](https://banddreea-movie-app.vercel.app/)

## Preview

<img src="assets/screenshot.png" alt="MovieApp screenshot"/>

<img src="assets/demo.gif" alt="MovieApp demo"/>

---

## What the app does

- Browse **Popular Movies**, **Top Rated Movies**, **Upcoming Movies**, and **TV Shows**
- Filter movies by **genre** using a menu
- **Search** for any movie/TV show by name
- Click on a movie to see more details like the genres, description, and give your rating
- **Rated movies** get saved so it's still there when you come back
- **Save favorite movies** and view them all on a dedicated My Favorites page
- Everything is **responsive** — it works on mobile too, with a different menu for smaller screens
- All pages have **pagination**

---

## What I used

- React (JavaScript) with Vite
- React Router for navigation
- Custom React hooks
- localStorage to save favorite movies and ratings
- Material UI (MUI) for the design
- CSS for custom styling
- Axios to fetch data from the TMDB API

---

## How to run it

1. Clone the repository:
   ```bash
   git clone https://github.com/banddreea/movie-app.git
   cd movie-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your TMDB API key like i did in `.env.example`:
   ```
   VITE_API_KEY=your_api_key_here
   ```
4. Start the development server and open the app in your browser:
   ```bash
   npm run dev
   ```

You can get a free TMDB API key at [themoviedb.org](https://www.themoviedb.org/settings/api)

---

## Notes

This is my first project so the code is not perfect but I learned a lot building it! 😄
