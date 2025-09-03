import React, { useState, useEffect } from 'react';

const SleeperFantasyDashboard = ({ leagueId }) => {
  const [currentWeek, setCurrentWeek] = useState(14);
  const [leagueData, setLeagueData] = useState(null);
  const [matchupData, setMatchupData] = useState([]);
  const [playersData, setPlayersData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sleeper API endpoints
  const SLEEPER_BASE_URL = 'https://api.sleeper.app/v1';

  // Get current NFL week
  const getCurrentNFLWeek = async () => {
    try {
      const response = await fetch(`${SLEEPER_BASE_URL}/state/nfl`);
      const nflState = await response.json();
      return nflState.week;
    } catch (error) {
      console.error('Error fetching current week:', error);
      return 14; // Fallback to week 14
    }
  };

  // Fetch league information
  const fetchLeagueData = async (leagueId) => {
    try {
      const response = await fetch(`${SLEEPER_BASE_URL}/league/${leagueId}`);
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch league data');
    }
  };

  // Fetch current week matchups
  const fetchMatchups = async (leagueId, week) => {
    try {
      const response = await fetch(`${SLEEPER_BASE_URL}/league/${leagueId}/matchups/${week}`);
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch matchup data');
    }
  };

  // Fetch all NFL players data
  const fetchAllPlayers = async () => {
    try {
      const response = await fetch(`${SLEEPER_BASE_URL}/players/nfl`);
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch players data');
    }
  };

  // Get league rosters
  const fetchRosters = async (leagueId) => {
    try {
      const response = await fetch(`${SLEEPER_BASE_URL}/league/${leagueId}/rosters`);
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch rosters');
    }
  };

  // Get league users
  const fetchUsers = async (leagueId) => {
    try {
      const response = await fetch(`${SLEEPER_BASE_URL}/league/${leagueId}/users`);
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch users');
    }
  };

  // Position mapping for display
  const getPositionColor = (position) => {
    const colors = {
      'QB': 'from-blue-600 to-blue-700',
      'RB': 'from-red-600 to-red-700',
      'WR': 'from-green-600 to-green-700',
      'TE': 'from-purple-600 to-purple-700',
      'K': 'from-indigo-600 to-indigo-700',
      'DEF': 'from-blue-800 to-blue-900'
    };
    return colors[position] || 'from-gray-600 to-gray-700';
  };

  // Initialize dashboard data
  useEffect(() => {
    const initializeDashboard = async () => {
      if (!leagueId) {
        setError('Please provide a league ID');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        // Get current NFL week
        const week = await getCurrentNFLWeek();
        setCurrentWeek(week);

        // Fetch all data in parallel
        const [league, matchups, players, rosters, users] = await Promise.all([
          fetchLeagueData(leagueId),
          fetchMatchups(leagueId, week),
          fetchAllPlayers(),
          fetchRosters(leagueId),
          fetchUsers(leagueId)
        ]);

        setLeagueData({ ...league, rosters, users });
        setMatchupData(matchups);
        setPlayersData(players);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeDashboard();
  }, [leagueId]);

  // Auto-refresh data every 2 minutes during games
  useEffect(() => {
    if (!leagueId) return;

    const interval = setInterval(async () => {
      try {
        const week = await getCurrentNFLWeek();
        if (week !== currentWeek) {
          setCurrentWeek(week);
        }
        
        // Refresh matchup data
        const matchups = await fetchMatchups(leagueId, week);
        setMatchupData(matchups);
      } catch (error) {
        console.error('Error refreshing data:', error);
      }
    }, 120000); // 2 minutes

    return () => clearInterval(interval);
  }, [leagueId, currentWeek]);

  // Render player card
  const PlayerCard = ({ playerId, isStarter = true }) => {
    const player = playersData[playerId];
    
    if (!player) {
      return (
        <div className="bg-gray-100 rounded-lg p-4 border-2 border-dashed border-gray-300">
          <div className="text-gray-500 text-sm">Loading player...</div>
        </div>
      );
    }

    const position = player.position || 'FLEX';
    const team = player.team || 'FA';
    const opponent = player.opponent || 'BYE';
    
    return (
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        {/* Player Header */}
        <div className={`bg-gradient-to-r ${getPositionColor(position)} text-white p-4`}>
          <div className="flex justify-between items-start">
            <div>
              <div className="text-xs font-medium opacity-90">{position}</div>
              <div className="text-lg font-bold">{player.first_name} {player.last_name}</div>
              <div className="text-sm opacity-90">{team}</div>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-90">Status</div>
              <div className={`text-sm font-bold ${player.injury_status ? 'text-red-200' : 'text-green-200'}`}>
                {player.injury_status || 'Healthy'}
              </div>
            </div>
          </div>
        </div>

        {/* Matchup Info */}
        <div className="p-4 space-y-3">
          {/* Game Details */}
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="font-semibold text-lg">{opponent === 'BYE' ? 'BYE WEEK' : `vs ${opponent}`}</div>
              <div className="text-xs text-gray-600">Week {currentWeek}</div>
            </div>
          </div>

          {/* Sleeper Stats */}
          <div>
            <h4 className="font-semibold text-sm text-gray-700 mb-2">Season Stats</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-blue-50 p-2 rounded text-center">
                <div className="font-semibold text-blue-700">{player.fantasy_points_ppr || '0'}</div>
                <div className="text-gray-600">PPR Points</div>
              </div>
              <div className="bg-blue-50 p-2 rounded text-center">
                <div className="font-semibold text-blue-700">{player.years_exp || '0'}</div>
                <div className="text-gray-600">Experience</div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          {player.news_updated && (
            <div className="bg-yellow-50 p-2 rounded">
              <div className="text-xs font-medium text-yellow-800">Recent News</div>
              <div className="text-xs text-yellow-700">Check Sleeper app for updates</div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-xl font-semibold text-gray-700">Loading Sleeper Data...</div>
          <div className="text-sm text-gray-500 mt-2">Fetching league information and current matchups</div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
          <div className="text-red-600 text-xl font-semibold mb-2">Error Loading Data</div>
          <div className="text-gray-600 mb-4">{error}</div>
          <div className="text-sm text-gray-500">
            Please check your league ID and try again
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {leagueData?.name || 'Fantasy Football League'}
          </h1>
          <p className="text-gray-600">Week {currentWeek} • 2024 NFL Season</p>
          <div className="mt-4 inline-flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
              <span>Live Sleeper Data</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
              <span>Auto-Updates Every 2 Minutes</span>
            </div>
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {leagueData?.total_rosters || 0} Teams
            </div>
          </div>
        </div>

        {/* League Info */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">{currentWeek}</div>
              <div className="text-sm text-gray-600">Current Week</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">{leagueData?.total_rosters || 0}</div>
              <div className="text-sm text-gray-600">Teams</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-600">{leagueData?.settings?.playoff_week_start || 15}</div>
              <div className="text-sm text-gray-600">Playoff Start</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">{matchupData.length}</div>
              <div className="text-sm text-gray-600">Active Matchups</div>
            </div>
          </div>
        </div>

        {/* Matchups Display */}
        <div className="space-y-6">
          {matchupData.map((matchup, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800">Matchup {matchup.matchup_id}</h3>
                <div className="text-sm text-gray-600">
                  Points: {matchup.points} | Projected: {matchup.points_bonus || 'N/A'}
                </div>
              </div>
              
              {/* Starting Lineup */}
              {matchup.starters && (
                <div>
                  <h4 className="font-semibold text-gray-700 mb-4">Starting Lineup</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                    {matchup.starters.map((playerId, playerIndex) => (
                      <PlayerCard key={playerIndex} playerId={playerId} isStarter={true} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-semibold text-green-800 mb-2">✅ Sleeper API Connected</h4>
          <div className="text-green-700 text-sm space-y-2">
            <p>• <strong>Real-time data</strong> from Sleeper API</p>
            <p>• <strong>Auto-updates</strong> current NFL week</p>
            <p>• <strong>Live matchup tracking</strong> every 2 minutes</p>
            <p>• <strong>Player injury status</strong> and news updates</p>
          </div>
          <div className="mt-3 text-xs text-green-600">
            League ID: {leagueId} • Next update in 2 minutes
          </div>
        </div>
      </div>
    </div>
  );
};

// Usage component with league ID input
const SleeperDashboardWrapper = () => {
  const [leagueId, setLeagueId] = useState('');
  const [activeDashboard, setActiveDashboard] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (leagueId.trim()) {
      setActiveDashboard(true);
    }
  };

  if (activeDashboard) {
    return <SleeperFantasyDashboard leagueId={leagueId} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Connect Your Sleeper League</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sleeper League ID
            </label>
            <input
              type="text"
              value={leagueId}
              onChange={(e) => setLeagueId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your league ID"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Load Dashboard
          </button>
        </form>
        <div className="mt-4 text-xs text-gray-500">
          <p>Find your League ID in your Sleeper league URL:</p>
          <code className="bg-gray-100 px-2 py-1 rounded mt-1 block">
            sleeper.app/leagues/YOUR_LEAGUE_ID/team
          </code>
        </div>
      </div>
    </div>
  );
};

export default SleeperDashboardWrapper;