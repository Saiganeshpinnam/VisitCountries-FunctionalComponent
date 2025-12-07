import './index.css'
import React from 'react'

const CountryItem = ({countryDetails, toggleIsVisited}) => {
  const {name, isVisited, id} = countryDetails
  const onVisitCountry = () => {
    toggleIsVisited(id)
  }

  return (
    <li className="each-country-item">
      <p className="country-name">{name}</p>
      {isVisited ? (
        <p className="visited-text">Visited</p>
      ) : (
        <button type="button" className="visit-button" onClick={onVisitCountry}>
          Visit
        </button>
      )}
    </li>
  )
}

export default CountryItem
