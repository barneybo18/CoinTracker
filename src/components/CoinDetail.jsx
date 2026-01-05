import { formatPrice, formatNumber } from '../services/api';
import PriceChart from './PriceChart';
import './CoinDetail.css';

function CoinDetail({ coin, onClose }) {
    if (!coin) {
        return (
            <div className="coin-detail-placeholder">
                <div className="placeholder-icon">📊</div>
                <h3>Select a coin</h3>
                <p>Click on any cryptocurrency to view detailed information and price charts</p>
            </div>
        );
    }

    return (
        <div className="coin-detail">
            <div className="coin-detail-header">
                <div className="coin-detail-info">
                    <img
                        src={coin.logo}
                        alt={coin.name}
                        className="coin-detail-logo"
                        onError={(e) => {
                            e.target.style.display = 'none';
                        }}
                    />
                    <div className="coin-detail-text">
                        <h2>{coin.name}</h2>
                        <span className="coin-detail-symbol">{coin.symbol}</span>
                        <span className="coin-detail-rank">Rank #{coin.cmcRank}</span>
                    </div>
                </div>
                <button className="close-btn" onClick={onClose} aria-label="Close">
                    ×
                </button>
            </div>

            <div className="coin-detail-price">
                <span className="current-price">{formatPrice(coin.price)}</span>
                <span className={`price-change ${coin.percentChange24h >= 0 ? 'positive' : 'negative'}`}>
                    {coin.percentChange24h >= 0 ? '▲' : '▼'} {Math.abs(coin.percentChange24h)?.toFixed(2)}%
                    <span className="change-label">24h</span>
                </span>
            </div>

            <PriceChart coin={coin} />

            <div className="coin-detail-stats">
                <div className="stat-item">
                    <span className="stat-label">Market Cap</span>
                    <span className="stat-value">{formatNumber(coin.marketCap)}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">24h Volume</span>
                    <span className="stat-value">{formatNumber(coin.volume24h)}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Circulating Supply</span>
                    <span className="stat-value">
                        {coin.circulatingSupply?.toLocaleString('en-US', { maximumFractionDigits: 0 })} {coin.symbol}
                    </span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">7d Change</span>
                    <span className={`stat-value ${coin.percentChange7d >= 0 ? 'positive' : 'negative'}`}>
                        {coin.percentChange7d >= 0 ? '+' : ''}{coin.percentChange7d?.toFixed(2)}%
                    </span>
                </div>
            </div>
        </div>
    );
}

export default CoinDetail;
