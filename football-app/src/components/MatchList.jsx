import React from 'react';
import './MatchList.css';

function MatchList({ matches, teamId }) {
  if (!matches || matches.length === 0) {
    return <div className="no-matches">No hay partidos disponibles</div>;
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Fecha no disponible';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', { 
        weekday: 'short',
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    } catch (e) {
      return dateString;
    }
  };

  const getMatchResult = (match) => {
    const homeScore = parseInt(match.intHomeScore);
    const awayScore = parseInt(match.intAwayScore);
    
    // Si no hay resultado aún (partido futuro)
    if (isNaN(homeScore) || isNaN(awayScore)) {
      return 'upcoming';
    }
    
    const isHomeTeam = match.idHomeTeam === teamId;
    
    if (homeScore > awayScore) {
      return isHomeTeam ? 'win' : 'loss';
    } else if (homeScore < awayScore) {
      return isHomeTeam ? 'loss' : 'win';
    }
    return 'draw';
  };

  const getResultLabel = (result) => {
    if (result === 'upcoming') return '📅 Próximo Partido';
    if (result === 'win') return '✓ Victoria';
    if (result === 'loss') return '✗ Derrota';
    return '= Empate';
  };

  return (
    <div className="matches-list">
      {matches.map((match) => {
        const result = getMatchResult(match);
        const homeScore = match.intHomeScore !== null && match.intHomeScore !== undefined ? match.intHomeScore : '-';
        const awayScore = match.intAwayScore !== null && match.intAwayScore !== undefined ? match.intAwayScore : '-';
        
        return (
          <div key={match.idEvent} className={`match-card result-${result}`}>
            <div className="match-date">
              📅 {formatDate(match.dateEvent)}
            </div>
            
            <div className="match-content">
              <div className="match-teams">
                <div className="team-home">
                  <span className="team-name">{match.strHomeTeam}</span>
                  <span className="team-score">{homeScore}</span>
                </div>
                
                <div className="match-separator">VS</div>
                
                <div className="team-away">
                  <span className="team-name">{match.strAwayTeam}</span>
                  <span className="team-score">{awayScore}</span>
                </div>
              </div>
              
              <div className={`match-result-badge ${result}`}>
                {getResultLabel(result)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MatchList;