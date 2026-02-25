// src/components/Navbar.js
import React, {useEffect, useState} from 'react'
import {NavLink, useHistory, useLocation} from 'react-router-dom'

const Navbar = () => {
  const [term, setTerm] = useState('')
  const history = useHistory()
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    setTerm(params.get('query') || '')
  }, [location.search])

  const handleSubmit = e => {
    e.preventDefault()
    const q = term.trim()
    history.push(q ? `/search?query=${encodeURIComponent(q)}` : '/search')
  }

  return (
    <header className="nav">
      <h1 className="nav__brand" onClick={() => history.push('/')}>
        movieDB
      </h1>

      <nav className="nav__links">
        <NavLink exact to="/" activeClassName="active">
          Popular
        </NavLink>
        <NavLink to="/top-rated" activeClassName="active">
          Top Rated
        </NavLink>
        <NavLink to="/upcoming" activeClassName="active">
          Upcoming
        </NavLink>
      </nav>

      <form className="nav__search" onSubmit={handleSubmit}>
        <input
          placeholder="Search movies..."
          value={term}
          onChange={e => setTerm(e.target.value)}
          aria-label="Search movies"
        />
        <button type="submit">Search</button>
      </form>
    </header>
  )
}

export default Navbar
