import React from 'react';

function LeagueList({ leagues, onSelect, selectedLeague }) {
  return (
    <div className="leagues-grid">
      {leagues.map((league) => (
        <div
          key={league.id}
          className={`league-card ${selectedLeague?.id === league.id ? 'active' : ''}`}
          onClick={() => onSelect(league)}
        >
          <h3>{league.name}</h3>
          <p>{league.sport}</p>
        </div>
      ))}
    </div>
  );
}

export default LeagueList;
