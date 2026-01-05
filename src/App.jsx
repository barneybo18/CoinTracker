import { useState, useEffect, useMemo } from 'react';
import CoinList from './components/CoinList';
import CoinDetail from './components/CoinDetail';
import SearchBar from './components/SearchBar';
import { fetchCoins } from './services/api';
import './index.css';

function App() {
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch coins on mount
  useEffect(() => {
    loadCoins();
  }, []);

  const loadCoins = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCoins(100);
      setCoins(data);
    } catch (err) {
      setError('Failed to load cryptocurrency data. Please check your API key and try again.');
      console.error('Error loading coins:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter coins based on search query
  const filteredCoins = useMemo(() => {
    if (!searchQuery.trim()) return coins;

    const query = searchQuery.toLowerCase();
    return coins.filter(
      coin =>
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)
    );
  }, [coins, searchQuery]);

  const handleSelectCoin = (coin) => {
    setSelectedCoin(coin);
  };

  const handleCloseCoinDetail = () => {
    setSelectedCoin(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📈</span>
            <h1>CryptoTracker</h1>
          </div>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-label">Coins</span>
              <span className="stat-value">{coins.length}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="content-wrapper">
          <div className="left-panel">
            <div className="search-section">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              {searchQuery && (
                <p className="search-results">
                  Found {filteredCoins.length} coin{filteredCoins.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            <CoinList
              coins={filteredCoins}
              selectedCoin={selectedCoin}
              onSelectCoin={handleSelectCoin}
              loading={loading}
              error={error}
            />
            {error && (
              <button className="retry-btn" onClick={loadCoins}>
                Retry
              </button>
            )}
          </div>
          <div className="right-panel">
            <CoinDetail coin={selectedCoin} onClose={handleCloseCoinDetail} />
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Data provided by CoinMarketCap API</p>
      </footer>
    </div>
  );
}

export default App;
