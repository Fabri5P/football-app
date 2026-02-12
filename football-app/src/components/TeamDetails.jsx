import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './TeamDetails.css';
import MatchList from './MatchList';

// Caché global para partidos (persiste mientras la app esté abierta)
const matchesCache = {};

function TeamDetails({ team, onBack }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLastMatches();
  }, [team]);

  // Función auxiliar con reintento automático
  const fetchWithRetry = async (url, retries = 2, delay = 1500) => {
    for (let i = 0; i <= retries; i++) {
      try {
        const response = await axios.get(url);
        return response;
      } catch (err) {
        if (i < retries) {
          await new Promise((res) => setTimeout(res, delay));
        } else {
          throw err;
        }
      }
    }
  };

  const fetchLastMatches = async () => {
    // Si ya tenemos los partidos en caché, los usamos directamente
    if (matchesCache[team.idTeam]) {
      setMatches(matchesCache[team.idTeam]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Paso 1: obtener los últimos partidos jugados
      const lastResponse = await fetchWithRetry(
        `https://www.thesportsdb.com/api/v1/json/3/eventslast.php?id=${team.idTeam}`
      );

      let pastMatches = [];

      if (lastResponse.data.results && lastResponse.data.results.length > 0) {
        pastMatches = lastResponse.data.results;
      }

      // Paso 2: si hay menos de 5, buscar en la temporada actual
      if (pastMatches.length < 5) {
        try {
          const currentYear = new Date().getFullYear();
          const season = `${currentYear - 1}-${currentYear}`;

          const seasonResponse = await fetchWithRetry(
            `https://www.thesportsdb.com/api/v1/json/3/eventsseason.php?id=${team.idLeague}&s=${season}`
          );

          if (seasonResponse.data.events) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const teamSeasonMatches = seasonResponse.data.events
              .filter((match) => {
                const matchDate = new Date(match.dateEvent);
                const isTeamMatch =
                  match.idHomeTeam === team.idTeam ||
                  match.idAwayTeam === team.idTeam;
                const isPlayed =
                  matchDate < today &&
                  match.intHomeScore !== null &&
                  match.intHomeScore !== '' &&
                  match.intAwayScore !== null &&
                  match.intAwayScore !== '';
                return isTeamMatch && isPlayed;
              })
              .sort((a, b) => new Date(b.dateEvent) - new Date(a.dateEvent));

            const existingIds = new Set(pastMatches.map((m) => m.idEvent));
            const newMatches = teamSeasonMatches.filter(
              (m) => !existingIds.has(m.idEvent)
            );
            pastMatches = [...pastMatches, ...newMatches];
          }
        } catch (err) {
          console.log('No se pudo obtener temporada actual:', err);
        }
      }

      // Paso 3: si aún hay menos de 5, buscar en la temporada anterior
      if (pastMatches.length < 5) {
        try {
          const currentYear = new Date().getFullYear();
          const prevSeason = `${currentYear - 2}-${currentYear - 1}`;

          const prevSeasonResponse = await fetchWithRetry(
            `https://www.thesportsdb.com/api/v1/json/3/eventsseason.php?id=${team.idLeague}&s=${prevSeason}`
          );

          if (prevSeasonResponse.data.events) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const prevMatches = prevSeasonResponse.data.events
              .filter((match) => {
                const matchDate = new Date(match.dateEvent);
                const isTeamMatch =
                  match.idHomeTeam === team.idTeam ||
                  match.idAwayTeam === team.idTeam;
                const isPlayed =
                  matchDate < today &&
                  match.intHomeScore !== null &&
                  match.intHomeScore !== '' &&
                  match.intAwayScore !== null &&
                  match.intAwayScore !== '';
                return isTeamMatch && isPlayed;
              })
              .sort((a, b) => new Date(b.dateEvent) - new Date(a.dateEvent));

            const existingIds = new Set(pastMatches.map((m) => m.idEvent));
            const newMatches = prevMatches.filter(
              (m) => !existingIds.has(m.idEvent)
            );
            pastMatches = [...pastMatches, ...newMatches];
          }
        } catch (err) {
          console.log('No se pudo obtener temporada anterior:', err);
        }
      }

      const result = pastMatches.slice(0, 5);

      // Guardar en caché para no repetir la petición
      matchesCache[team.idTeam] = result;
      setMatches(result);
    } catch (err) {
      setError('Error al cargar los partidos. Intenta nuevamente.');
      console.error('Error fetching matches:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="team-details">
      <button onClick={onBack} className="back-button">
        ← Volver a Equipos
      </button>

      <div className="team-details-card">
        <div className="team-details-header">
          <div className="team-badge-large">
            <img
              src={team.strTeamBadge || team.strBadge}
              alt={`${team.strTeam} badge`}
              onError={(e) => {
                e.target.src =
                  'https://www.thesportsdb.com/images/media/team/badge/default.png';
              }}
            />
          </div>

          <div className="team-details-info">
            <h2 className="team-details-name">{team.strTeam}</h2>

            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">País</span>
                <span className="detail-value">{team.strCountry || 'N/A'}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Estadio</span>
                <span className="detail-value">{team.strStadium || 'N/A'}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Fundado</span>
                <span className="detail-value">{team.intFormedYear || 'N/A'}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Liga</span>
                <span className="detail-value">{team.strLeague || 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>

        {team.strDescriptionES && (
          <div className="team-description">
            <h3>Descripción</h3>
            <p>{team.strDescriptionES.substring(0, 400)}...</p>
          </div>
        )}

        {team.strStadiumThumb && (
          <div className="stadium-image">
            <img
              src={team.strStadiumThumb}
              alt={`${team.strStadium}`}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>

      {/* Sección de partidos */}
      <div className="matches-section">
        <h3 className="section-title">
          Últimos Partidos
          {matches.length > 0 && ` (${matches.length})`}
        </h3>

        {loading && <div className="loading">⚽ Cargando partidos...</div>}

        {error && (
          <div className="error">
            {error}
            <br />
            <button
              onClick={fetchLastMatches}
              style={{
                marginTop: '12px',
                padding: '8px 20px',
                background: 'var(--pitch-green)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && matches.length === 0 && (
          <div className="no-matches">
            No hay información de partidos disponibles para este equipo
          </div>
        )}

        {!loading && !error && matches.length > 0 && (
          <>
            {matches.length < 5 && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                ℹ️ Solo hay {matches.length} partido(s) jugado(s) disponible(s)
              </p>
            )}
            <MatchList matches={matches} teamId={team.idTeam} />
          </>
        )}
      </div>
    </div>
  );
}

export default TeamDetails;
