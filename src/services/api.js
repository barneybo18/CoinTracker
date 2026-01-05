const CMC_API_KEY = import.meta.env.VITE_CMC_API_KEY;
const BASE_URL = '/api/coinmarketcap';

/**
 * Fetch top cryptocurrencies with market data
 * @param {number} limit - Number of coins to fetch
 * @returns {Promise<Array>} List of coins with market data
 */
export async function fetchCoins(limit = 100) {
    // If no API key is configured, use demo data
    if (!CMC_API_KEY || CMC_API_KEY === 'your_coinmarketcap_api_key_here') {
        console.log('No API key configured, using demo data');
        return getDemoCoins();
    }

    try {
        const response = await fetch(
            `${BASE_URL}/v1/cryptocurrency/listings/latest?limit=${limit}&convert=USD`,
            {
                headers: {
                    'X-CMC_PRO_API_KEY': CMC_API_KEY,
                    'Accept': 'application/json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        // Transform CMC data to our format
        return data.data.map(coin => ({
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol,
            slug: coin.slug,
            price: coin.quote.USD.price,
            percentChange24h: coin.quote.USD.percent_change_24h,
            percentChange7d: coin.quote.USD.percent_change_7d,
            marketCap: coin.quote.USD.market_cap,
            volume24h: coin.quote.USD.volume_24h,
            circulatingSupply: coin.circulating_supply,
            cmcRank: coin.cmc_rank,
            // CMC logo URL pattern
            logo: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`
        }));
    } catch (error) {
        console.error('Error fetching coins, falling back to demo data:', error);
        return getDemoCoins();
    }
}

/**
 * Demo cryptocurrency data for testing without API key
 */
function getDemoCoins() {
    return [
        { id: 1, name: 'Bitcoin', symbol: 'BTC', slug: 'bitcoin', price: 97234.56, percentChange24h: 2.34, percentChange7d: 5.67, marketCap: 1920000000000, volume24h: 45000000000, circulatingSupply: 19750000, cmcRank: 1, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' },
        { id: 1027, name: 'Ethereum', symbol: 'ETH', slug: 'ethereum', price: 3456.78, percentChange24h: 1.23, percentChange7d: 8.90, marketCap: 415000000000, volume24h: 18000000000, circulatingSupply: 120000000, cmcRank: 2, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' },
        { id: 825, name: 'Tether', symbol: 'USDT', slug: 'tether', price: 1.00, percentChange24h: 0.01, percentChange7d: 0.02, marketCap: 95000000000, volume24h: 65000000000, circulatingSupply: 95000000000, cmcRank: 3, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' },
        { id: 1839, name: 'BNB', symbol: 'BNB', slug: 'bnb', price: 712.34, percentChange24h: -0.45, percentChange7d: 3.21, marketCap: 106000000000, volume24h: 1200000000, circulatingSupply: 149000000, cmcRank: 4, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' },
        { id: 5426, name: 'Solana', symbol: 'SOL', slug: 'solana', price: 212.45, percentChange24h: 4.56, percentChange7d: 12.34, marketCap: 98000000000, volume24h: 4500000000, circulatingSupply: 460000000, cmcRank: 5, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/5426.png' },
        { id: 52, name: 'XRP', symbol: 'XRP', slug: 'xrp', price: 2.34, percentChange24h: -1.23, percentChange7d: 2.10, marketCap: 134000000000, volume24h: 8500000000, circulatingSupply: 57000000000, cmcRank: 6, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' },
        { id: 3408, name: 'USD Coin', symbol: 'USDC', slug: 'usd-coin', price: 1.00, percentChange24h: 0.00, percentChange7d: 0.01, marketCap: 42000000000, volume24h: 6000000000, circulatingSupply: 42000000000, cmcRank: 7, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/3408.png' },
        { id: 2010, name: 'Cardano', symbol: 'ADA', slug: 'cardano', price: 1.12, percentChange24h: 2.34, percentChange7d: 6.78, marketCap: 39000000000, volume24h: 1100000000, circulatingSupply: 35000000000, cmcRank: 8, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/2010.png' },
        { id: 74, name: 'Dogecoin', symbol: 'DOGE', slug: 'dogecoin', price: 0.38, percentChange24h: 5.67, percentChange7d: 15.23, marketCap: 55000000000, volume24h: 3200000000, circulatingSupply: 145000000000, cmcRank: 9, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/74.png' },
        { id: 5805, name: 'Avalanche', symbol: 'AVAX', slug: 'avalanche', price: 42.56, percentChange24h: 3.45, percentChange7d: 8.90, marketCap: 17000000000, volume24h: 780000000, circulatingSupply: 400000000, cmcRank: 10, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/5805.png' },
        { id: 1958, name: 'TRON', symbol: 'TRX', slug: 'tron', price: 0.26, percentChange24h: 1.23, percentChange7d: 4.56, marketCap: 23000000000, volume24h: 950000000, circulatingSupply: 88000000000, cmcRank: 11, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1958.png' },
        { id: 6636, name: 'Polkadot', symbol: 'DOT', slug: 'polkadot-new', price: 8.45, percentChange24h: -0.89, percentChange7d: 5.12, marketCap: 12000000000, volume24h: 450000000, circulatingSupply: 1400000000, cmcRank: 12, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/6636.png' },
        { id: 3890, name: 'Polygon', symbol: 'POL', slug: 'polygon', price: 0.56, percentChange24h: 2.10, percentChange7d: 7.89, marketCap: 5600000000, volume24h: 320000000, circulatingSupply: 10000000000, cmcRank: 13, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/3890.png' },
        { id: 5994, name: 'Shiba Inu', symbol: 'SHIB', slug: 'shiba-inu', price: 0.0000234, percentChange24h: 6.78, percentChange7d: 18.45, marketCap: 14000000000, volume24h: 890000000, circulatingSupply: 589000000000000, cmcRank: 14, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/5994.png' },
        { id: 1975, name: 'Chainlink', symbol: 'LINK', slug: 'chainlink', price: 23.45, percentChange24h: 1.56, percentChange7d: 9.23, marketCap: 14500000000, volume24h: 780000000, circulatingSupply: 620000000, cmcRank: 15, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1975.png' },
        { id: 4943, name: 'Dai', symbol: 'DAI', slug: 'multi-collateral-dai', price: 1.00, percentChange24h: 0.01, percentChange7d: 0.00, marketCap: 5300000000, volume24h: 210000000, circulatingSupply: 5300000000, cmcRank: 16, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/4943.png' },
        { id: 11419, name: 'Toncoin', symbol: 'TON', slug: 'toncoin', price: 5.67, percentChange24h: 3.21, percentChange7d: 11.45, marketCap: 14000000000, volume24h: 320000000, circulatingSupply: 2500000000, cmcRank: 17, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/11419.png' },
        { id: 2, name: 'Litecoin', symbol: 'LTC', slug: 'litecoin', price: 112.34, percentChange24h: 0.89, percentChange7d: 4.56, marketCap: 8400000000, volume24h: 560000000, circulatingSupply: 75000000, cmcRank: 18, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/2.png' },
        { id: 3717, name: 'Wrapped Bitcoin', symbol: 'WBTC', slug: 'wrapped-bitcoin', price: 97180.45, percentChange24h: 2.31, percentChange7d: 5.62, marketCap: 15000000000, volume24h: 450000000, circulatingSupply: 154000, cmcRank: 19, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/3717.png' },
        { id: 1831, name: 'Bitcoin Cash', symbol: 'BCH', slug: 'bitcoin-cash', price: 478.90, percentChange24h: 1.45, percentChange7d: 6.78, marketCap: 9400000000, volume24h: 380000000, circulatingSupply: 19700000, cmcRank: 20, logo: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1831.png' }
    ];
}

/**
 * Fetch coin metadata including description
 * @param {string} coinId - CoinMarketCap coin ID
 * @returns {Promise<Object>} Coin metadata
 */
export async function fetchCoinMetadata(coinId) {
    try {
        const response = await fetch(
            `${BASE_URL}/v2/cryptocurrency/info?id=${coinId}`,
            {
                headers: {
                    'X-CMC_PRO_API_KEY': CMC_API_KEY,
                    'Accept': 'application/json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return data.data[coinId];
    } catch (error) {
        console.error('Error fetching coin metadata:', error);
        throw error;
    }
}

/**
 * Generate simulated historical price data
 * Note: CoinMarketCap historical data requires paid plan.
 * This function generates realistic-looking data for demo purposes.
 * @param {Object} coin - Coin data with current price
 * @param {number} days - Number of days of history
 * @returns {Array} Historical price data points
 */
export function generateHistoricalData(coin, days = 7) {
    const data = [];
    const now = Date.now();
    const msPerDay = 24 * 60 * 60 * 1000;
    const currentPrice = coin.price;

    // Use the percent changes to create realistic volatility
    const dailyVolatility = Math.abs(coin.percentChange24h || 5) / 100;

    // Generate data points
    const pointCount = days === 1 ? 24 : days;
    const interval = days === 1 ? msPerDay / 24 : msPerDay;

    let price = currentPrice;

    // Work backwards from current price
    for (let i = pointCount; i >= 0; i--) {
        const timestamp = now - (i * interval);

        // Add some randomness based on volatility
        const randomChange = (Math.random() - 0.5) * 2 * dailyVolatility * price;

        if (i === 0) {
            // Last point is the current price
            price = currentPrice;
        } else {
            price = price - randomChange;
            // Keep price positive and reasonable
            price = Math.max(price, currentPrice * 0.5);
            price = Math.min(price, currentPrice * 1.5);
        }

        data.push({
            timestamp,
            date: new Date(timestamp).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: days === 1 ? '2-digit' : undefined
            }),
            price: Number(price.toFixed(price < 1 ? 6 : 2))
        });
    }

    return data;
}

/**
 * Format large numbers (market cap, volume)
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
export function formatNumber(num) {
    if (num >= 1e12) {
        return `$${(num / 1e12).toFixed(2)}T`;
    }
    if (num >= 1e9) {
        return `$${(num / 1e9).toFixed(2)}B`;
    }
    if (num >= 1e6) {
        return `$${(num / 1e6).toFixed(2)}M`;
    }
    if (num >= 1e3) {
        return `$${(num / 1e3).toFixed(2)}K`;
    }
    return `$${num.toFixed(2)}`;
}

/**
 * Format price with appropriate decimal places
 * @param {number} price - Price to format
 * @returns {string} Formatted price string
 */
export function formatPrice(price) {
    if (price >= 1000) {
        return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (price >= 1) {
        return `$${price.toFixed(2)}`;
    }
    if (price >= 0.0001) {
        return `$${price.toFixed(4)}`;
    }
    return `$${price.toFixed(8)}`;
}
