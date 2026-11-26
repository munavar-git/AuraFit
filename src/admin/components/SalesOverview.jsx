import { useState } from "react";

const timeRanges = {
    "7D": { days: 7, buckets: 7 },
    "30D": { days: 30, buckets: 5 },
    "90D": { days: 90, buckets: 3 },
    "1Y": { days: 365, buckets: 12 }
};

const DAY_MS = 24 * 60 * 60 * 1000;

function SalesOverview({ orders }) {
    const [timeRange, setTimeRange] = useState("30D");
    const [activePoint, setActivePoint] = useState(null);

    const { days, buckets } = timeRanges[timeRange];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startDate = today.getTime() - (days - 1) * DAY_MS;
    const endDate = today.getTime() + DAY_MS;

    // Exclude cancelled and invalid orders
    const validOrders = orders
        .filter(order =>
            String(order.status).toLowerCase() !== "cancelled"
        )
        .map(order => ({
            date: new Date(order.createdAt).getTime(),
            total: Number(order.total)
        }))
        .filter(order =>
            Number.isFinite(order.date) &&
            Number.isFinite(order.total)
        );

    // Orders within the selected period
    const periodOrders = validOrders.filter(order =>
        order.date >= startDate &&
        order.date < endDate
    );

    const totalOrderValue = periodOrders.reduce(
        (sum, order) => sum + order.total,
        0
    );

    const averageOrderValue = periodOrders.length
        ? totalOrderValue / periodOrders.length
        : 0;

    // Previous period comparison
    const previousStart = startDate - days * DAY_MS;

    const previousOrderValue = validOrders
        .filter(order =>
            order.date >= previousStart &&
            order.date < startDate
        )
        .reduce((sum, order) => sum + order.total, 0);

    const growth = previousOrderValue > 0
        ? ((totalOrderValue - previousOrderValue) /
            previousOrderValue) * 100
        : null;

    // Create chart data
    const bucketWidth = (endDate - startDate) / buckets;

    const chartData = Array.from(
        { length: buckets },
        (_, index) => {
            const start = startDate + index * bucketWidth;
            const end = start + bucketWidth;

            const value = periodOrders
                .filter(order =>
                    order.date >= start &&
                    order.date < end
                )
                .reduce((sum, order) => sum + order.total, 0);

            const label = new Date(start).toLocaleDateString(
                "en-IN",
                timeRange === "7D"
                    ? { weekday: "short" }
                    : timeRange === "1Y"
                        ? { month: "short" }
                        : { month: "short", day: "numeric" }
            );

            return { label, value };
        }
    );

    // Calculate SVG coordinates
    const maxValue = Math.max(
        1000,
        Math.ceil(
            Math.max(...chartData.map(item => item.value)) / 1000
        ) * 1000
    );

    const points = chartData.map((item, index) => ({
        ...item,
        x: 55 + (index * 510) / (buckets - 1),
        y: 210 - (item.value / maxValue) * 180
    }));

    const linePath = points.map((point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    ).join(" ");

    const areaPath = `${linePath} L565 210 L55 210 Z`;

    function formatCurrency(value) {
        return `₹${value.toLocaleString("en-IN", {
            maximumFractionDigits: 0
        })}`;
    }

    return (
        <div className="bg-white border border-gray-200 p-5 md:p-6">

            {/* Section Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">

                    <span className="w-7 h-7 border border-gray-300 rounded-full flex items-center justify-center text-xs">
                        01
                    </span>

                    <h2 className="text-sm font-bold tracking-wider">
                        SALES OVERVIEW
                    </h2>

                </div>

                <i className="ri-line-chart-line text-xl text-gray-500"></i>
            </div>

            {/* Order Value and Filters */}
            <div className="flex flex-wrap items-start justify-between gap-4 mt-6">

                <div>
                    <p className="text-sm text-gray-500">
                        Order value · Last {days} days
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight mt-2">
                        {formatCurrency(totalOrderValue)}
                    </h2>

                    <p className={`text-xs mt-2 font-medium ${
                        growth === null
                            ? "text-gray-500"
                            : growth >= 0
                                ? "text-green-700"
                                : "text-red-600"
                    }`}>
                        {growth !== null
                            ? `${growth >= 0 ? "↑ +" : "↓ "}${growth.toFixed(1)}% vs previous period`
                            : totalOrderValue > 0
                                ? "New order value in this period"
                                : "No orders in this period"}
                    </p>
                </div>

                <div className="flex border border-gray-200">

                    {Object.keys(timeRanges).map(range => (
                        <button
                            key={range}
                            onClick={() => {
                                setTimeRange(range);
                                setActivePoint(null);
                            }}
                            className={`px-3 py-2 text-xs font-medium transition ${
                                timeRange === range
                                    ? "bg-black text-white"
                                    : "text-gray-500 hover:bg-gray-100"
                            }`}
                        >
                            {range}
                        </button>
                    ))}

                </div>
            </div>

            {/* SVG Chart */}
            <div className="mt-8 overflow-x-auto">

                <svg
                    viewBox="0 0 600 245"
                    className="w-full min-w-80"
                    aria-label="Order value over time"
                    role="img"
                >

                    <defs>
                        <linearGradient
                            id="salesGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor="#171717"
                                stopOpacity="0.12"
                            />

                            <stop
                                offset="100%"
                                stopColor="#171717"
                                stopOpacity="0.01"
                            />
                        </linearGradient>
                    </defs>

                    {/* Horizontal grid and Y-axis */}
                    {Array.from({ length: 5 }, (_, index) => {
                        const y = 30 + index * 45;
                        const value =
                            maxValue * (4 - index) / 4;

                        return (
                            <g key={index}>
                                <line
                                    x1="55"
                                    x2="565"
                                    y1={y}
                                    y2={y}
                                    stroke="#e5e7eb"
                                    strokeDasharray="4 4"
                                />

                                <text
                                    x="5"
                                    y={y + 4}
                                    fontSize="10"
                                    fill="#9ca3af"
                                >
                                    {value.toLocaleString("en-IN", {
                                        notation: "compact",
                                        maximumFractionDigits: 1
                                    })}
                                </text>
                            </g>
                        );
                    })}

                    {/* Graph background */}
                    <path
                        d={areaPath}
                        fill="url(#salesGradient)"
                    />

                    {/* Graph line */}
                    <path
                        d={linePath}
                        stroke="#171717"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        fill="none"
                    />

                    {/* Data points and X-axis */}
                    {points.map((point, index) => (
                        <g key={index}>

                            <circle
                                cx={point.x}
                                cy={point.y}
                                r={activePoint === index ? 5 : 3.5}
                                fill="white"
                                stroke="#171717"
                                strokeWidth="2"
                                onMouseEnter={() =>
                                    setActivePoint(index)
                                }
                                onMouseLeave={() =>
                                    setActivePoint(null)
                                }
                                className="cursor-pointer"
                            >
                                <title>
                                    {point.label}: {formatCurrency(point.value)}
                                </title>
                            </circle>

                            <text
                                x={point.x}
                                y="235"
                                textAnchor="middle"
                                fontSize="10"
                                fill="#9ca3af"
                            >
                                {point.label}
                            </text>

                        </g>
                    ))}

                    {/* Tooltip */}
                    {activePoint !== null && (
                        <g pointerEvents="none">

                            <rect
                                x={Math.max(
                                    0,
                                    Math.min(
                                        points[activePoint].x - 45,
                                        510
                                    )
                                )}
                                y={Math.max(
                                    0,
                                    points[activePoint].y - 32
                                )}
                                width="90"
                                height="23"
                                rx="3"
                                fill="#171717"
                            />

                            <text
                                x={Math.max(
                                    45,
                                    Math.min(
                                        points[activePoint].x,
                                        555
                                    )
                                )}
                                y={Math.max(
                                    15,
                                    points[activePoint].y - 17
                                )}
                                fill="white"
                                textAnchor="middle"
                                fontSize="10"
                            >
                                {formatCurrency(
                                    points[activePoint].value
                                )}
                            </text>

                        </g>
                    )}

                </svg>

            </div>

            {/* Bottom Statistics */}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-5 mt-4">

                <div>
                    <p className="text-xs text-gray-500">
                        Average Order Value
                    </p>

                    <h3 className="text-xl font-bold mt-2">
                        {formatCurrency(averageOrderValue)}
                    </h3>
                </div>

                <div>
                    <p className="text-xs text-gray-500">
                        Orders in this period
                    </p>

                    <h3 className="text-xl font-bold mt-2">
                        {periodOrders.length}
                    </h3>
                </div>

            </div>

        </div>
    );
}

export default SalesOverview;