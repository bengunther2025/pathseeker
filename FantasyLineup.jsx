import React, { useState, useEffect } from 'react';

const FantasyLineup = () => {
  const [lineup, setLineup] = useState({
    qb: { name: 'Justin Herbert', team: 'LAC', opponent: '', stats: {} },
    rb1: { name: 'Christian McCaffrey', team: 'SF', opponent: '', stats: {} },
    rb2: { name: 'Bucky Irving', team: 'TB', opponent: '', stats: {} },
    wr1: { name: 'Davante Adams', team: 'NYJ', opponent: '', stats: {} },
    wr2: { name: 'Courtland Sutton', team: 'DEN', opponent: '', stats: {} },
    wr3: { name: 'Jameson Williams', team: 'DET', opponent: '', stats: {} },
    te: { name: 'Mark Andrews', team: 'BAL', opponent: '', stats: {} },
    flex: { name: 'Jaylen Waddle', team: 'MIA', opponent: '', stats: {} },
    k: { name: 'Tyler Bass', team: 'BUF', opponent: '', stats: {} },
    def: { name: 'Detroit Lions', team: 'DET', opponent: '', stats: {} }
  });

  const [bench, setBench] = useState([
    { name: 'Drake Maye', team: 'NE', position: 'QB' },
    { name: 'Jaydon Blue', team: 'TEX', position: 'RB' },
    { name: 'Ollie Gordon', team: 'LAC', position: 'RB' },
    { name: 'Aaron Jones', team: 'MIN', position: 'RB' },
    { name: 'Christian Kirk', team: 'JAX', position: 'WR' }
  ]);

  const [gameData, setGameData] = useState({});
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration - in production, this would come from an API
  const mockMatchupData = {
    'Justin Herbert': {
      opponent: 'vs DEN',
      gameTime: 'Sunday 4:25 PM',
      weather: '72°F, Clear',
      venue: 'SoFi Stadium',
      vsOpponent: { games: 6, yards: 1847, touchdowns: 12, rating: 98.4, avgPoints: 21.3 },
      season2024: { completions: 285, attempts: 425, yards: 3135, touchdowns: 18, avgPoints: 18.7 },
      lastFiveGames: [18.2, 24.1, 15.8, 22.4, 19.7],
      injuryStatus: 'Healthy', matchupRating: 'Favorable', projectedPoints: 19.2
    },
    'Christian McCaffrey': {
      opponent: 'vs CHI',
      gameTime: 'Sunday 4:25 PM',
      weather: '58°F, Partly Cloudy',
      venue: "Levi's Stadium",
      vsOpponent: { games: 4, rushYards: 412, touchdowns: 3, receptions: 16, avgPoints: 18.5 },
      season2024: { rushYards: 988, rushTDs: 8, receptions: 45, recYards: 321, avgPoints: 16.8 },
      lastFiveGames: [22.4, 8.2, 15.6, 19.8, 24.1],
      injuryStatus: 'Healthy', matchupRating: 'Very Favorable', projectedPoints: 21.8
    },
    'Bucky Irving': {
      opponent: '@ LAC',
      gameTime: 'Sunday 4:05 PM',
      weather: '72°F, Clear',
      venue: 'SoFi Stadium',
      vsOpponent: { games: 1, rushYards: 67, touchdowns: 0, receptions: 3, avgPoints: 8.7 },
      season2024: { rushYards: 785, rushTDs: 6, receptions: 35, recYards: 278, avgPoints: 12.4 },
      lastFiveGames: [16.8, 11.2, 8.5, 14.6, 18.9],
      injuryStatus: 'Healthy', matchupRating: 'Favorable', projectedPoints: 13.7
    },
    'Davante Adams': {
      opponent: 'vs MIA',
      gameTime: 'Sunday 1:00 PM',
      weather: '42°F, Snow Showers',
      venue: 'MetLife Stadium',
      vsOpponent: { games: 8, receptions: 52, yards: 634, touchdowns: 4, avgPoints: 14.2 },
      season2024: { receptions: 63, yards: 849, touchdowns: 7, targets: 98, avgPoints: 13.8 },
      lastFiveGames: [11.4, 18.6, 9.3, 16.2, 20.1],
      injuryStatus: 'Healthy', matchupRating: 'Neutral', projectedPoints: 14.5
    },
    'Courtland Sutton': {
      opponent: '@ LAC',
      gameTime: 'Sunday 4:05 PM',
      weather: '72°F, Clear',
      venue: 'SoFi Stadium',
      vsOpponent: { games: 6, receptions: 28, yards: 398, touchdowns: 2, avgPoints: 11.8 },
      season2024: { receptions: 58, yards: 772, touchdowns: 4, targets: 89, avgPoints: 11.6 },
      lastFiveGames: [8.9, 15.2, 7.4, 12.6, 18.3],
      injuryStatus: 'Healthy', matchupRating: 'Difficult', projectedPoints: 10.2
    },
    'Jameson Williams': {
      opponent: 'vs GB',
      gameTime: 'Thursday 8:15 PM',
      weather: 'Dome',
      venue: 'Ford Field',
      vsOpponent: { games: 2, receptions: 8, yards: 124, touchdowns: 2, avgPoints: 16.4 },
      season2024: { receptions: 35, yards: 567, touchdowns: 2, targets: 58, avgPoints: 9.8 },
      lastFiveGames: [6.7, 21.4, 8.1, 4.2, 15.6],
      injuryStatus: 'Healthy', matchupRating: 'Favorable', projectedPoints: 12.8
    },
    'Mark Andrews': {
      opponent: '@ NYG',
      gameTime: 'Sunday 1:00 PM',
      weather: '45°F, Overcast',
      venue: 'MetLife Stadium',
      vsOpponent: { games: 5, receptions: 18, yards: 201, touchdowns: 2, avgPoints: 9.4 },
      season2024: { receptions: 45, yards: 513, touchdowns: 8, targets: 67, avgPoints: 11.2 },
      lastFiveGames: [14.3, 8.6, 16.7, 9.1, 12.4],
      injuryStatus: 'Healthy', matchupRating: 'Favorable', projectedPoints: 11.8
    },
    'Jaylen Waddle': {
      opponent: '@ NYJ',
      gameTime: 'Sunday 1:00 PM',
      weather: '42°F, Snow Showers',
      venue: 'MetLife Stadium',
      vsOpponent: { games: 6, receptions: 32, yards: 387, touchdowns: 1, avgPoints: 9.8 },
      season2024: { receptions: 54, yards: 618, touchdowns: 2, targets: 78, avgPoints: 9.4 },
      lastFiveGames: [7.8, 12.1, 6.4, 11.9, 15.2],
      injuryStatus: 'Healthy', matchupRating: 'Neutral', projectedPoints: 9.7
    },
    'Tyler Bass': {
      opponent: '@ DET',
      gameTime: 'Sunday 1:00 PM',
      weather: 'Dome',
      venue: 'Ford Field',
      vsOpponent: { games: 3, fieldGoals: 6, extraPoints: 8, avgPoints: 8.3 },
      season2024: { fieldGoals: 22, extraPoints: 38, percentage: 84.6, avgPoints: 8.9 },
      lastFiveGames: [12, 6, 9, 11, 7],
      injuryStatus: 'Healthy', matchupRating: 'Difficult', projectedPoints: 7.5
    },
    'Detroit Lions': {
      opponent: 'vs BUF',
      gameTime: 'Sunday 1:00 PM',
      weather: 'Dome',
      venue: 'Ford Field',
      vsOpponent: { games: 2, sacks: 6, interceptions: 2, fumbles: 1, avgPoints: 8.5 },
      season2024: { sacks: 38, interceptions: 12, fumbles: 8, defensive_tds: 2, avgPoints: 9.2 },
      lastFiveGames: [14, 6, 12, 8, 16],
      injuryStatus: 'Healthy', matchupRating: 'Very Favorable', projectedPoints: 11.2
    }
  };

  const getMatchupDifficulty = (rating) => {
    const colors = {
      'Very Favorable': 'text-green-600 bg-green-50',
      'Favorable': 'text-green-500 bg-green-50',
      'Neutral': 'text-yellow-600 bg-yellow-50',
      'Difficult': 'text-red-500 bg-red-50',
      'Very Difficult': 'text-red-600 bg-red-50'
    };
    return colors[rating] || colors['Neutral'];
  };

  const PlayerCard = ({ position, player }) => {
    const playerData = mockMatchupData[player.name];
    
    if (!player.name) {
      return (
        <div className="bg-gray-100 rounded-lg p-4 border-2 border-dashed border-gray-300">
          <div className="text-gray-500 text-sm font-medium">{position.toUpperCase()}</div>
          <div className="text-gray-400 text-xs mt-1">Add Player</div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        {/* Player Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-xs font-medium opacity-90">{position.toUpperCase()}</div>
              <div className="text-lg font-bold">{player.name}</div>
              <div className="text-sm opacity-90">{player.team}</div>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-90">Projected</div>
              <div className="text-xl font-bold">{playerData?.projectedPoints || '--'}</div>
            </div>
          </div>
        </div>

        {/* Matchup Info */}
        {playerData && (
          <div className="p-4 space-y-4">
            {/* Game Details */}
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <div className="font-semibold text-lg">{playerData.opponent}</div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchupDifficulty(playerData.matchupRating)}`}>
                  {playerData.matchupRating}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                <div>{playerData.gameTime}</div>
                <div>{playerData.weather}</div>
                <div className="col-span-2">{playerData.venue}</div>
              </div>
            </div>

            {/* Stats vs Opponent */}
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">Career vs {playerData.opponent.split(' ')[1]}</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="bg-blue-50 p-2 rounded">
                  <div className="font-semibold text-blue-700">{playerData.vsOpponent.games}</div>
                  <div className="text-gray-600">Games</div>
                </div>
                <div className="bg-blue-50 p-2 rounded">
                  <div className="font-semibold text-blue-700">{playerData.vsOpponent.yards}</div>
                  <div className="text-gray-600">Pass Yds</div>
                </div>
                <div className="bg-blue-50 p-2 rounded">
                  <div className="font-semibold text-blue-700">{playerData.vsOpponent.touchdowns}</div>
                  <div className="text-gray-600">TD</div>
                </div>
                <div className="bg-blue-50 p-2 rounded">
                  <div className="font-semibold text-blue-700">{playerData.vsOpponent.rating}</div>
                  <div className="text-gray-600">Rating</div>
                </div>
                <div className="bg-blue-50 p-2 rounded">
                  <div className="font-semibold text-blue-700">{playerData.vsOpponent.avgPoints}</div>
                  <div className="text-gray-600">Avg Pts</div>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <div className="font-semibold text-green-700">{playerData.injuryStatus}</div>
                  <div className="text-gray-600">Status</div>
                </div>
              </div>
            </div>

            {/* Recent Performance */}
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">Last 5 Games</h4>
              <div className="flex gap-1">
                {playerData.lastFiveGames.map((points, index) => (
                  <div key={index} className="flex-1 bg-gray-100 rounded p-1 text-center">
                    <div className="text-xs font-medium">{points}</div>
                  </div>
                ))}
              </div>
              <div className="text-xs text-gray-600 mt-1">Fantasy Points</div>
            </div>

            {/* 2024 Season Stats */}
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">2024 Season</h4>
              <div className="grid grid-cols-4 gap-1 text-xs">
                <div className="text-center">
                  <div className="font-semibold">{playerData.season2024.completions}/{playerData.season2024.attempts}</div>
                  <div className="text-gray-600">Comp/Att</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">{playerData.season2024.yards}</div>
                  <div className="text-gray-600">Yards</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">{playerData.season2024.touchdowns}</div>
                  <div className="text-gray-600">TD</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">{playerData.season2024.avgPoints}</div>
                  <div className="text-gray-600">Avg</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Fantasy Football Lineup</h1>
          <p className="text-gray-600">Week 14 • 2024 NFL Season</p>
          <div className="mt-4 inline-flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
              <span>Live Updates</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
              <span>Career Stats vs Opponent</span>
            </div>
          </div>
        </div>

        {/* Lineup Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          <PlayerCard position="QB" player={lineup.qb} />
          <PlayerCard position="RB1" player={lineup.rb1} />
          <PlayerCard position="RB2" player={lineup.rb2} />
          <PlayerCard position="WR1" player={lineup.wr1} />
          <PlayerCard position="WR2" player={lineup.wr2} />
          <PlayerCard position="WR3" player={lineup.wr3} />
          <PlayerCard position="TE" player={lineup.te} />
          <PlayerCard position="FLEX" player={lineup.flex} />
          <PlayerCard position="K" player={lineup.k} />
          <PlayerCard position="DEF" player={lineup.def} />
        </div>

        {/* Bench Players */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Bench Players</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {bench.map((player, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs font-medium text-gray-500 mb-1">{player.position}</div>
                <div className="font-semibold text-sm text-gray-800">{player.name}</div>
                <div className="text-xs text-gray-600">{player.team}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Lineup Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">131.5</div>
              <div className="text-sm text-gray-600">Projected Total</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">6</div>
              <div className="text-sm text-gray-600">Favorable Matchups</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-yellow-600">0</div>
              <div className="text-sm text-gray-600">Injury Concerns</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-red-600">2</div>
              <div className="text-sm text-gray-600">Difficult Matchups</div>
            </div>
          </div>
          
          {/* Matchup Breakdown */}
          <div className="mt-6 bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-sm text-gray-700 mb-3">Weekly Outlook</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-green-600 mb-1">🔥 Best Plays:</div>
                <div className="text-gray-700">• Christian McCaffrey vs CHI (21.8)</div>
                <div className="text-gray-700">• Justin Herbert vs DEN (19.2)</div>
                <div className="text-gray-700">• Detroit Lions vs BUF (11.2)</div>
              </div>
              <div>
                <div className="font-medium text-red-600 mb-1">⚠️ Risky Plays:</div>
                <div className="text-gray-700">• Tyler Bass @ DET (7.5)</div>
                <div className="text-gray-700">• Courtland Sutton @ LAC (10.2)</div>
                <div className="text-gray-700">• Jaylen Waddle @ NYJ (9.7)</div>
              </div>
            </div>
          </div>
        </div>

        {/* API Instructions */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold text-yellow-800 mb-2">🔌 Connect Live Data</h4>
          <p className="text-yellow-700 text-sm">
            This UI is ready for live data integration. Connect to ESPN Fantasy API, Yahoo Sports API, or NFL Data API to get real-time stats, injury updates, and live scoring.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FantasyLineup;