import React from 'react'
import './ConcessionCard.css'

const ConcessionCard = ({ concession }) => {
  return (
    <div className="concession-card">
        <img src={concession.canImage} alt="Candy" />
        <div className="concession-card-body">
          <h3>{concession.brand}</h3>
          <p>{concession.descrip.slice(0, 125)+"..."}</p>
        </div>
    </div>
  )
}

export default ConcessionCard;



