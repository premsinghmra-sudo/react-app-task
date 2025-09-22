import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <>
   <nav className="navbar navbar-expand-lg navbar-light bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Prem</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link" aria-current="page" to="/">Home</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="/textform">FormTex</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/counters">Counter</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="todo">Todo List</Link>
        </li>
      </ul>
     

    </div>
  </div>
</nav>

    </>
  )
}
