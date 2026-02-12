import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';
import Header from './components/Header';
import LeagueList from './components/LeagueList';
import TeamCard from './components/TeamCard';
import TeamDetails from './components/TeamDetails';

function App() {
  const [leagues] = useState([
    { id: '4328', name: 'English Premier League', sport: 'Soccer' },
    { id: '4335', name: 'Spanish La Liga', sport: 'Soccer' },
    { id: '4331', name: 'German Bundesliga', sport: 'Soccer' },
    { id: '4332', name: 'Italian Serie A', sport: 'Soccer' },
    { id: '4334', name: 'French Ligue 1', sport: 'Soccer' },
  ]);

  const [selectedLeague, setSelectedLeague] = useState(null);
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Caché en memoria: guarda los equipos ya cargados por liga
  const teamsCache = useRef({});

  useEffect(() => {
    if (selectedLeague) {
      fetchTeams(selectedLeague.id);
    }
  }, [selectedLeague]);

  const fetchTeams = async (leagueId, retryCount = 0) => {
    // Si ya tenemos los equipos en caché, los usamos sin llamar a la API
    if (teamsCache.current[leagueId]) {
      setTeams(teamsCache.current[leagueId]);
      return;
    }

    setLoading(true);
    setError(null);
    setTeams([]);

    try {
      const response = await axios.get(
        `https://www.thesportsdb.com/api/v1/json/3/lookup_all_teams.php?id=${leagueId}`
      );

      if (response.data.teams) {
        // Guardar en caché antes de setear el estado
        teamsCache.current[leagueId] = response.data.teams;
        setTeams(response.data.teams);
      } else {
        setError('No se encontraron equipos para esta liga');
      }
    } catch (err) {
      // Reintento automático una vez si falla (puede ser rate limit temporal)
      if (retryCount < 1) {
        console.warn('Error al cargar equipos, reintentando en 2s...');
        setTimeout(() => fetchTeams(leagueId, retryCount + 1), 2000);
        return;
      }
      setError('Error al cargar los equipos. Espera unos segundos y vuelve a intentarlo.');
      console.error('Error fetching teams:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLeagueSelect = (league) => {
    setSelectedLeague(league);
    setSelectedTeam(null);
  };

  const handleTeamSelect = (team) => {
    setSelectedTeam(team);
  };

  const handleBackToTeams = () => {
    setSelectedTeam(null);
  };

  const handleBackToLeagues = () => {
    setSelectedLeague(null);
    setTeams([]);
    setSelectedTeam(null);
  };

  return (
    <div className="app">
      <Header />

      <div className="main-content">
        <div className="container">
          {selectedTeam ? (
            <TeamDetails
              team={selectedTeam}
              onBack={handleBackToTeams}
            />
          ) : selectedLeague ? (
            <>
              <button onClick={handleBackToLeagues} className="back-button">
                ← Volver a Ligas
              </button>

              <div className="teams-section">
                <h2 className="section-title">{selectedLeague.name}</h2>

                {loading && <div className="loading">⚽ Cargando equipos...</div>}
                {error && (
                  <div className="error">
                    {error}
                    <br />
                    <button
                      onClick={() => fetchTeams(selectedLeague.id)}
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

                {!loading && !error && teams.length > 0 && (
                  <div className="teams-grid">
                    {teams.map((team) => (
                      <TeamCard
                        key={team.idTeam}
                        team={team}
                        onClick={() => handleTeamSelect(team)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="leagues-section">
              <h2 className="section-title">Selecciona una Liga</h2>
              <LeagueList
                leagues={leagues}
                onSelect={handleLeagueSelect}
                selectedLeague={selectedLeague}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;