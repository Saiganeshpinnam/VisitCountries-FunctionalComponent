import './index.css'

const VisitedCountryItem = props => {
  const {visitedCountryDetails, toggleIsVisited} = props
  const {imageUrl, name, id} = visitedCountryDetails
  const onIgnoreCountry = () => {
    toggleIsVisited(id)
  }

  return (
    <li className="each-visited-country-item">
      <img className="country-image" alt="thumbnail" src={imageUrl} />
      <div className="country-name-and-button-container">
        <p className="country-name">{name}</p>
        <button
          type="button"
          className="remove-button"
          onClick={onIgnoreCountry}
        >
          Remove
        </button>
      </div>
    </li>
  )
}

export default VisitedCountryItem
