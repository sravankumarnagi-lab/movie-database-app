import React from 'react'
import './App.css'
import {Switch, Route, Redirect} from 'react-router-dom'

import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import MovieDetails from './pages/MovieDetails'
import SearchedMovies from './pages/SearchedMovies'

const App = props => {
  // Props may include: popularMoviesURL, topRatedMoviesURL, upcomingMoviesURL, searchMoviesURL
  return (
    <>
      <Navbar />
      <main className="container" role="main">
        <Switch>
          <Route
            exact
            path="/"
            render={routeProps => <PopularMovies {...routeProps} {...props} />}
          />
          <Route
            exact
            path="/top-rated"
            render={routeProps => <TopRatedMovies {...routeProps} {...props} />}
          />
          <Route
            exact
            path="/upcoming"
            render={routeProps => <UpcomingMovies {...routeProps} {...props} />}
          />
          <Route
            exact
            path="/movie/:id"
            render={routeProps => <MovieDetails {...routeProps} {...props} />}
          />
          <Route
            exact
            path="/search"
            render={routeProps => <SearchedMovies {...routeProps} {...props} />}
          />

          {/* optional: support old /home paths */}
          <Redirect from="/home" to="/" />

          {/* 404 */}
          <Route render={() => <div className="status">Not Found</div>} />
        </Switch>
      </main>
    </>
  )
}

export default App
