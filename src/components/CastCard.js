// src/components/CastCard.js

import React from 'react'
import {IMAGE_BASE_URL} from '../utils/constants'

function CastCard({castMember}) {
  const {name, character, profile_path} = castMember

  const imageUrl = profile_path
    ? `${IMAGE_BASE_URL}${profile_path}`
    : '/placeholder-person.png' // Use a placeholder for people too

  return (
    <div className="cast-card">
      <img src={imageUrl} alt={name} className="cast-image" />
      <div className="cast-info">
        <p className="cast-name">**{name}**</p>
        <p className="cast-character">as {character}</p>
      </div>
    </div>
  )
}

export default CastCard
