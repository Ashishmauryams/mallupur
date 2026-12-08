import { useMemo, useState } from "react";
import {
    Activity,
    CheckCircle2,
    XCircle,
    Cpu,
    Clock,
    Layers,
    Search,
    RefreshCw,
} from "lucide-react";
import "./AiUsageDashboard.scss";

const INITIAL_USAGE_DATA = {
    CLOUDFLARE: {
        totalRequests: 1,
        successfulRequests: 1,
        failedRequests: 0,
        inputTokens: 993,
        outputTokens: 107,
        totalTokens: 1100,
        neuronsUsed: 0,
        averageResponseTimeMs: 2148,
    },
    UNKNOWN: {
        totalRequests: 1,
        successfulRequests: 0,
        failedRequests: 0,
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        neuronsUsed: 0,
        averageResponseTimeMs: 0,
    },
    GROQ: {
        totalRequests: 4,
        successfulRequests: 3,
        failedRequests: 1,
        inputTokens: 2024,
        outputTokens: 804,
        totalTokens: 2828,
        neuronsUsed: 0,
        averageResponseTimeMs: 1758,
    },
};

const AiUsageDashboard = ({ usageData = INITIAL_USAGE_DATA, onRefresh }) => {
    const [selectedProvider, setSelectedProvider] = useState("ALL");
    const [searchQuery, setSearchQuery] = useState("");

    const providersList = useMemo(() => {
        return Object.entries(usageData || {}).map(([provider, metrics]) => {
            const total = metrics?.totalRequests || 0;
            const success = metrics?.successfulRequests || 0;
            const successRate = total > 0 ? ((success / total) * 100).toFixed(1) : "0.0";

            return {
                provider,
                totalRequests: total,
                successfulRequests: success,
                failedRequests: metrics?.failedRequests || 0,
                inputTokens: metrics?.inputTokens || 0,
                outputTokens: metrics?.outputTokens || 0,
                totalTokens: metrics?.totalTokens || 0,
                neuronsUsed: metrics?.neuronsUsed || 0,
                averageResponseTimeMs: metrics?.averageResponseTimeMs || 0,
                successRate,
            };
        });
    }, [usageData]);

    const summaryStats = useMemo(() => {
        const totals = providersList.reduce(
            (acc, item) => {
                acc.totalRequests += item.totalRequests;
                acc.successfulRequests += item.successfulRequests;
                acc.failedRequests += item.failedRequests;
                acc.totalTokens += item.totalTokens;
                acc.inputTokens += item.inputTokens;
                acc.outputTokens += item.outputTokens;
                acc.neuronsUsed += item.neuronsUsed;
                if (item.averageResponseTimeMs > 0) {
                    acc.latencySum += item.averageResponseTimeMs;
                    acc.activeLatencyProviders += 1;
                }
                return acc;
            },
            {
                totalRequests: 0,
                successfulRequests: 0,
                failedRequests: 0,
                totalTokens: 0,
                inputTokens: 0,
                outputTokens: 0,
                neuronsUsed: 0,
                latencySum: 0,
                activeLatencyProviders: 0,
            }
        );

        const avgLatency =
            totals.activeLatencyProviders > 0
                ? Math.round(totals.latencySum / totals.activeLatencyProviders)
                : 0;

        const overallSuccessRate =
            totals.totalRequests > 0
                ? ((totals.successfulRequests / totals.totalRequests) * 100).toFixed(1)
                : "0.0";

        return {
            ...totals,
            avgLatency,
            overallSuccessRate,
        };
    }, [providersList]);

    const filteredProviders = useMemo(() => {
        return providersList.filter((item) => {
            const matchesFilter =
                selectedProvider === "ALL" || item.provider === selectedProvider;
            const matchesSearch = item.provider
                .toLowerCase()
                .includes(searchQuery.trim().toLowerCase());
            return matchesFilter && matchesSearch;
        });
    }, [providersList, selectedProvider, searchQuery]);

    const formatNumber = (num) => Number(num || 0).toLocaleString("en-IN");

    return (
        <div className="ai-usage-page">
            <div className="ai-usage-page__container">
                {/* Page Header */}
                <header className="ai-usage-page__header">
                    <div>
                        <span className="ai-usage-page__badge">Admin Telemetry</span>
                        <h1 className="ai-usage-page__title">AI Provider Usage & Performance</h1>
                        <p className="ai-usage-page__subtitle">
                            Monitor requests, token consumption, response latency, and failure rates across providers.
                        </p>
                    </div>

                    {onRefresh && (
                        <button
                            type="button"
                            className="ai-usage-page__refresh-btn"
                            onClick={onRefresh}
                        >
                            <RefreshCw size={16} />
                            <span>Refresh Data</span>
                        </button>
                    )}
                </header>

                {/* Top Summary KPIs */}
                <section className="ai-usage-page__kpi-grid">
                    <div className="kpi-card">
                        <div className="kpi-card__top">
                            <span className="kpi-card__label">Total Requests</span>
                            <div className="kpi-card__icon kpi-card__icon--primary">
                                <Activity size={20} />
                            </div>
                        </div>
                        <div className="kpi-card__value">
                            {formatNumber(summaryStats.totalRequests)}
                        </div>
                        <div className="kpi-card__meta">
                            <span className="text-success">
                                {summaryStats.successfulRequests} Success
                            </span>
                            <span>•</span>
                            <span className="text-danger">
                                {summaryStats.failedRequests} Failed
                            </span>
                        </div>
                    </div>

                    <div className="kpi-card">
                        <div className="kpi-card__top">
                            <span className="kpi-card__label">Total Tokens Used</span>
                            <div className="kpi-card__icon kpi-card__icon--primary">
                                <Cpu size={20} />
                            </div>
                        </div>
                        <div className="kpi-card__value">
                            {formatNumber(summaryStats.totalTokens)}
                        </div>
                        <div className="kpi-card__meta">
                            <span>In: {formatNumber(summaryStats.inputTokens)}</span>
                            <span>•</span>
                            <span>Out: {formatNumber(summaryStats.outputTokens)}</span>
                        </div>
                    </div>

                    <div className="kpi-card">
                        <div className="kpi-card__top">
                            <span className="kpi-card__label">Success Rate</span>
                            <div className="kpi-card__icon kpi-card__icon--success">
                                <CheckCircle2 size={20} />
                            </div>
                        </div>
                        <div className="kpi-card__value">
                            {summaryStats.overallSuccessRate}%
                        </div>
                        <div className="kpi-card__meta">
                            <span>Across {providersList.length} providers</span>
                        </div>
                    </div>

                    <div className="kpi-card">
                        <div className="kpi-card__top">
                            <span className="kpi-card__label">Avg Response Time</span>
                            <div className="kpi-card__icon kpi-card__icon--warning">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="kpi-card__value">
                            {formatNumber(summaryStats.avgLatency)} ms
                        </div>
                        <div className="kpi-card__meta">
                            <span>Neurons used: {formatNumber(summaryStats.neuronsUsed)}</span>
                        </div>
                    </div>
                </section>

                {/* Filter & Search Toolbar */}
                <section className="ai-usage-page__toolbar">
                    <div className="filter-pills">
                        <button
                            type="button"
                            className={`filter-pill ${selectedProvider === "ALL" ? "is-active" : ""}`}
                            onClick={() => setSelectedProvider("ALL")}
                        >
                            All Providers ({providersList.length})
                        </button>

                        {providersList.map((item) => (
                            <button
                                key={item.provider}
                                type="button"
                                className={`filter-pill ${selectedProvider === item.provider ? "is-active" : ""
                                    }`}
                                onClick={() => setSelectedProvider(item.provider)}
                            >
                                {item.provider}
                            </button>
                        ))}
                    </div>

                    <div className="search-box">
                        <Search size={17} className="search-box__icon" />
                        <input
                            type="text"
                            className="search-box__input"
                            placeholder="Search provider..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </section>

                {/* Provider Cards */}
                <section className="ai-usage-page__providers-grid">
                    {filteredProviders.length === 0 ? (
                        <div className="empty-state">
                            <Layers size={28} />
                            <p>No matching AI provider metrics found.</p>
                        </div>
                    ) : (
                        filteredProviders.map((item) => {
                            const hasFailures = item.failedRequests > 0;
                            const isUnknown = item.provider === "UNKNOWN";

                            return (
                                <article
                                    key={item.provider}
                                    className={`provider-card ${hasFailures ? "provider-card--has-error" : ""
                                        }`}
                                >
                                    <div className="provider-card__header">
                                        <div>
                                            <h2 className="provider-card__name">{item.provider}</h2>
                                            <span className="provider-card__latency">
                                                Avg Latency: <strong>{item.averageResponseTimeMs} ms</strong>
                                            </span>
                                        </div>

                                        <span
                                            className={`status-badge ${isUnknown
                                                    ? "status-badge--warning"
                                                    : hasFailures
                                                        ? "status-badge--error"
                                                        : "status-badge--success"
                                                }`}
                                        >
                                            {isUnknown
                                                ? "Unidentified"
                                                : hasFailures
                                                    ? "Partial Errors"
                                                    : "Healthy"}
                                        </span>
                                    </div>

                                    <div className="provider-card__metrics">
                                        <div className="metric-box">
                                            <span className="metric-box__label">Total Requests</span>
                                            <strong className="metric-box__value">
                                                {item.totalRequests}
                                            </strong>
                                        </div>

                                        <div className="metric-box">
                                            <span className="metric-box__label">Successful</span>
                                            <strong className="metric-box__value text-success">
                                                {item.successfulRequests}
                                            </strong>
                                        </div>

                                        <div className="metric-box">
                                            <span className="metric-box__label">Failed</span>
                                            <strong
                                                className={`metric-box__value ${hasFailures ? "text-danger" : ""
                                                    }`}
                                            >
                                                {item.failedRequests}
                                            </strong>
                                        </div>

                                        <div className="metric-box">
                                            <span className="metric-box__label">Neurons Used</span>
                                            <strong className="metric-box__value">
                                                {item.neuronsUsed}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="token-breakdown">
                                        <div className="token-breakdown__head">
                                            <span>Token Consumption</span>
                                            <strong>{formatNumber(item.totalTokens)} total</strong>
                                        </div>

                                        <div className="token-breakdown__details">
                                            <span>Input: {formatNumber(item.inputTokens)}</span>
                                            <span>Output: {formatNumber(item.outputTokens)}</span>
                                        </div>
                                    </div>

                                    <div className="success-meter">
                                        <div className="success-meter__label">
                                            <span>Success Rate</span>
                                            <span>{item.successRate}%</span>
                                        </div>
                                        <div className="success-meter__track">
                                            <div
                                                className="success-meter__fill"
                                                style={{ width: `${item.successRate}%` }}
                                            />
                                        </div>
                                    </div>
                                </article>
                            );
                        })
                    )}
                </section>

                {/* Comparison Table */}
                <section className="ai-usage-page__table-card">
                    <div className="table-card__header">
                        <h2 className="table-card__title">Provider Breakdown Table</h2>
                        <span className="table-card__count">
                            Showing {filteredProviders.length} of {providersList.length}
                        </span>
                    </div>

                    <div className="table-responsive">
                        <table className="usage-table">
                            <thead>
                                <tr>
                                    <th>Provider</th>
                                    <th>Total Req</th>
                                    <th>Success</th>
                                    <th>Failed</th>
                                    <th>Input Tokens</th>
                                    <th>Output Tokens</th>
                                    <th>Total Tokens</th>
                                    <th>Neurons</th>
                                    <th>Avg Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProviders.map((row) => (
                                    <tr key={row.provider}>
                                        <td className="font-semibold">{row.provider}</td>
                                        <td>{formatNumber(row.totalRequests)}</td>
                                        <td>
                                            <span className="inline-status inline-status--success">
                                                <CheckCircle2 size={14} />
                                                {formatNumber(row.successfulRequests)}
                                            </span>
                                        </td>
                                        <td>
                                            <span
                                                className={`inline-status ${row.failedRequests > 0
                                                        ? "inline-status--error"
                                                        : ""
                                                    }`}
                                            >
                                                {row.failedRequests > 0 && <XCircle size={14} />}
                                                {formatNumber(row.failedRequests)}
                                            </span>
                                        </td>
                                        <td>{formatNumber(row.inputTokens)}</td>
                                        <td>{formatNumber(row.outputTokens)}</td>
                                        <td className="font-semibold">
                                            {formatNumber(row.totalTokens)}
                                        </td>
                                        <td>{formatNumber(row.neuronsUsed)}</td>
                                        <td>{formatNumber(row.averageResponseTimeMs)} ms</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AiUsageDashboard;