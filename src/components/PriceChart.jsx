import { useState, useEffect, useMemo } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart
} from 'recharts';
import { generateHistoricalData, formatPrice } from '../services/api';
import './PriceChart.css';

const TIME_RANGES = [
    { label: '24H', days: 1 },
    { label: '7D', days: 7 },
    { label: '30D', days: 30 }
];

function PriceChart({ coin }) {
    const [selectedRange, setSelectedRange] = useState(7);
    const [isLoading, setIsLoading] = useState(false);

    const chartData = useMemo(() => {
        if (!coin) return [];
        setIsLoading(true);
        const data = generateHistoricalData(coin, selectedRange);
        setIsLoading(false);
        return data;
    }, [coin, selectedRange]);

    const priceChange = useMemo(() => {
        if (chartData.length < 2) return 0;
        const firstPrice = chartData[0].price;
        const lastPrice = chartData[chartData.length - 1].price;
        return ((lastPrice - firstPrice) / firstPrice) * 100;
    }, [chartData]);

    const isPositive = priceChange >= 0;
    const chartColor = isPositive ? '#10b981' : '#ef4444';

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="chart-tooltip">
                    <p className="tooltip-date">{label}</p>
                    <p className="tooltip-price">{formatPrice(payload[0].value)}</p>
                </div>
            );
        }
        return null;
    };

    if (!coin) return null;

    return (
        <div className="price-chart">
            <div className="chart-header">
                <div className="chart-title">
                    <span>Price Chart</span>
                    <span className={`chart-change ${isPositive ? 'positive' : 'negative'}`}>
                        {isPositive ? '+' : ''}{priceChange.toFixed(2)}%
                    </span>
                </div>
                <div className="time-range-selector">
                    {TIME_RANGES.map(({ label, days }) => (
                        <button
                            key={days}
                            className={`range-btn ${selectedRange === days ? 'active' : ''}`}
                            onClick={() => setSelectedRange(days)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="chart-container">
                {isLoading ? (
                    <div className="chart-loading">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id={`gradient-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 11 }}
                                dy={10}
                                interval="preserveStartEnd"
                            />
                            <YAxis
                                domain={['auto', 'auto']}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 11 }}
                                tickFormatter={(value) => formatPrice(value)}
                                width={80}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="price"
                                stroke={chartColor}
                                strokeWidth={2}
                                fill={`url(#gradient-${coin.id})`}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
}

export default PriceChart;
