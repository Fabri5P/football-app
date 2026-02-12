import React, { useState } from 'react';

function TeamCard({ team, onClick }) {
  const [imageError, setImageError] = useState(false);
  
  const badgeUrl = team.strTeamBadge || team.strBadge || '';

  return (
    <div className="team-card" onClick={onClick}>
      <div className="team-badge-container">
        {!imageError && badgeUrl ? (
          <img 
            src={badgeUrl} 
            alt={`${team.strTeam} badge`}
            className="team-badge"
            onError={(e) => {
              setImageError(true);
              e.target.style.display = 'none';
            }}
            loading="lazy"
          />
        ) : (
          <div className="team-badge-placeholder">
            ⚽
          </div>
        )}
      </div>
      
      <h3 className="team-name">{team.strTeam}</h3>
      
      <div className="team-info">
        <div className="team-info-item">
          <span className="label">País:</span>
          <span>{team.strCountry || 'N/A'}</span>
        </div>
        <div className="team-info-item">
          <span className="label">Estadio:</span>
          <span>{team.strStadium || 'N/A'}</span>
        </div>
      </div>
    </div>
  );
}

export default TeamCard;