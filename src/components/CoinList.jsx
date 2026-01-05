import { formatPrice, formatNumber } from '../services/api';
import './CoinList.css';

function CoinList({ coins, selectedCoin, onSelectCoin, loading, error }) {
    if (loading) {
        return (
            <div className="coin-list-loading">
                <div className="spinner"></div>
                <p>Loading cryptocurrencies...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="coin-list-error">
                <span className="error-icon">⚠️</span>
                <p>{error}</p>
            </div>
        );
    }

    if (!coins || coins.length === 0) {
        return (
            <div className="coin-list-empty">
                <p>No coins found</p>
            </div>
        );
    }

    return (
        <div className="coin-list">
            <div className="coin-list-header">
                <span className="col-rank">#</span>
                <span className="col-name">Name</span>
                <span className="col-price">Price</span>
                <span className="col-change">24h %</span>
                <span className="col-market-cap">Market Cap</span>
            </div>
            <div className="coin-list-body">
                {coins.map((coin) => (
                    <div
                        key={coin.id}
                        className={`coin-row ${selectedCoin?.id === coin.id ? 'selected' : ''}`}
                        onClick={() => onSelectCoin(coin)}
                    >
                        <span className="col-rank">{coin.cmcRank}</span>
                        <span className="col-name">
                            <img
                                src={coin.logo}
                                alt={coin.name}
                                className="coin-logo"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                            <span className="coin-info">
                                <span className="coin-name">{coin.name}</span>
                                <span className="coin-symbol">{coin.symbol}</span>
                            </span>
                        </span>
                        <span className="col-price">{formatPrice(coin.price)}</span>
                        <span className={`col-change ${coin.percentChange24h >= 0 ? 'positive' : 'negative'}`}>
                            {coin.percentChange24h >= 0 ? '+' : ''}{coin.percentChange24h?.toFixed(2)}%
                        </span>
                        <span className="col-market-cap">{formatNumber(coin.marketCap)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CoinList;
