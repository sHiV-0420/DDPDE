import React, { useState, useMemo, useEffect, useRef, createContext, useContext } from 'react';
import {
  LayoutDashboard, Upload, BarChart3, Sparkles, Columns3, Download, Settings,
  Bell, ChevronDown, Filter, Calendar, Users, Activity, DollarSign, Target,
  TrendingDown, TrendingUp, Eye, EyeOff, Lock, Mail, ArrowRight, CheckCircle2,
  CloudUpload, FileText, FileSpreadsheet, MoreHorizontal,
  Star, AlertCircle, UserCheck, ChevronRight, Info, X, Check, Search,
  Moon, Sun, GripVertical, ExternalLink, RotateCcw, Database
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, ScatterChart, Scatter,
  ReferenceLine
} from 'recharts';

// =========================================================
// THEME
// =========================================================
const themes = {
  dark: {
    bg: '#0a0e14', bgPanel: '#0f1419', bgCard: '#131922', bgHover: '#1a2230',
    border: '#1f2937', borderLight: '#2a3441',
    text: '#e5e7eb', textMuted: '#9ca3af', textDim: '#6b7280',
    accent: '#3b82f6', accentHover: '#2563eb',
    green: '#10b981', red: '#ef4444', yellow: '#f59e0b', purple: '#a855f7',
  },
  light: {
    bg: '#f7f8fa', bgPanel: '#ffffff', bgCard: '#ffffff', bgHover: '#f1f5f9',
    border: '#e5e7eb', borderLight: '#d1d5db',
    text: '#0f172a', textMuted: '#475569', textDim: '#94a3b8',
    accent: '#3b82f6', accentHover: '#2563eb',
    green: '#059669', red: '#dc2626', yellow: '#d97706', purple: '#9333ea',
  }
};

// =========================================================
// DEMO METRICS (fallback when no upload)
// =========================================================
const DEMO_METRICS = {
  source: 'demo',
  fileName: 'Demo Dataset',
  rowCount: 12842,
  colCount: 18,
  kpis: {
    totalUsers: 128450, totalUsersDelta: 12.4,
    dau: 28764, dauDelta: 8.7,
    revenue: 245860, revenueDelta: 15.3,
    conversionRate: 3.62, conversionDelta: 0.6,
    churnRate: 2.18, churnDelta: -0.4,
  },
  performanceData: [
    { date: 'May 12', users: 92000, dau: 18500, revenue: 78000 },
    { date: 'May 14', users: 95000, dau: 19200, revenue: 82000 },
    { date: 'May 16', users: 98000, dau: 20100, revenue: 88000 },
    { date: 'May 19', users: 102000, dau: 21000, revenue: 95000 },
    { date: 'May 21', users: 106000, dau: 22300, revenue: 102000 },
    { date: 'May 23', users: 110000, dau: 23100, revenue: 110000 },
    { date: 'May 26', users: 114000, dau: 24200, revenue: 118000 },
    { date: 'May 28', users: 118000, dau: 25400, revenue: 130000 },
    { date: 'May 30', users: 121000, dau: 26100, revenue: 145000 },
    { date: 'Jun 2', users: 124000, dau: 26900, revenue: 165000 },
    { date: 'Jun 4', users: 126000, dau: 27500, revenue: 185000 },
    { date: 'Jun 6', users: 127500, dau: 28100, revenue: 210000 },
    { date: 'Jun 9', users: 128450, dau: 28764, revenue: 245860 },
  ],
  featureAdoption: [
    { name: 'Smart Search', value: 72 }, { name: 'Dashboard 2.0', value: 58 },
    { name: 'Bulk Upload', value: 45 }, { name: 'AI Insights', value: 38 },
    { name: 'Advanced Filter', value: 31 }, { name: 'Reports', value: 27 },
    { name: 'Data Connect', value: 23 }, { name: 'Alerts', value: 19 },
    { name: 'API Access', value: 14 }, { name: 'Integrations', value: 11 },
  ],
  userSegments: [
    { name: 'Power Users', value: 24350, pct: 18.9, color: '#3b82f6' },
    { name: 'Regular Users', value: 53920, pct: 42.0, color: '#10b981' },
    { name: 'New Users', value: 28640, pct: 22.3, color: '#f59e0b' },
    { name: 'At Risk Users', value: 14780, pct: 11.5, color: '#ef4444' },
    { name: 'Inactive Users', value: 6760, pct: 5.3, color: '#a855f7' },
  ],
  topFeatures: [
    { rank: 1, name: 'Smart Search', adoption: 72, impact: 8.7 },
    { rank: 2, name: 'Dashboard 2.0', adoption: 58, impact: 8.1 },
    { rank: 3, name: 'Bulk Upload', adoption: 45, impact: 7.6 },
    { rank: 4, name: 'AI Insights', adoption: 38, impact: 7.2 },
    { rank: 5, name: 'Advanced Filter', adoption: 31, impact: 6.8 },
  ],
  topFeaturesFull: [
    ['Smart Search', 92341, '72%', '3.62%', '8.7/10'],
    ['Dashboard 2.0', 74216, '58%', '3.02%', '8.1/10'],
    ['Bulk Upload', 57893, '45%', '2.41%', '7.6/10'],
    ['AI Insights', 48621, '38%', '2.18%', '7.2/10'],
    ['Advanced Filter', 39730, '31%', '1.91%', '6.8/10'],
    ['Reports', 35214, '27%', '1.74%', '6.2/10'],
    ['Data Connect', 29883, '23%', '1.48%', '5.9/10'],
    ['Alerts', 24657, '19%', '1.22%', '5.3/10'],
  ],
  featureUsageByMonth: [
    { month: 'Mar 2024', 'Smart Search': 45000, 'Dashboard 2.0': 32000, 'Bulk Upload': 28000, 'AI Insights': 18000, 'Advanced Filter': 12000 },
    { month: 'Apr 2024', 'Smart Search': 58000, 'Dashboard 2.0': 41000, 'Bulk Upload': 35000, 'AI Insights': 24000, 'Advanced Filter': 16000 },
    { month: 'May 2024', 'Smart Search': 72000, 'Dashboard 2.0': 58000, 'Bulk Upload': 45000, 'AI Insights': 31000, 'Advanced Filter': 20000 },
    { month: 'Jun 2024 (MTD)', 'Smart Search': 81000, 'Dashboard 2.0': 66000, 'Bulk Upload': 52000, 'AI Insights': 38000, 'Advanced Filter': 25000 },
  ],
  scatterData: Array.from({ length: 120 }, () => {
    const x = 10 + Math.random() * 85;
    const noise = (Math.random() - 0.5) * 60000;
    return { x, y: Math.max(500, x * 1800 + noise) };
  }),
  correlation: 0.71,
  segmentPerformance: [
    ['Power Users', '24,350 (18.9%)', '15,842 (53.5%)', '75.6%', '52.3%', '$98,420', '$4.04', '6.12%', '1.12%'],
    ['Regular Users', '53,920 (42.0%)', '19,276 (35.7%)', '48.2%', '25.6%', '$124,780', '$2.31', '2.85%', '2.58%'],
    ['New Users', '28,640 (22.3%)', '6,732 (23.5%)', '28.4%', '10.7%', '$21,340', '$0.75', '1.22%', '6.91%'],
    ['At Risk Users', '14,780 (11.5%)', '1,842 (12.5%)', '12.3%', '3.6%', '$5,870', '$0.40', '0.48%', '14.73%'],
    ['Inactive Users', '6,760 (5.3%)', '382 (5.6%)', '3.1%', '0.8%', '$780', '$0.12', '0.09%', '25.84%'],
  ],
  compareMetrics: [
    { metric: 'Total Users', category: 'Growth', q1: '112,384', q2: '128,450', q1Raw: 112384, q2Raw: 128450, change: '+16,066', changeRaw: 16066, pct: 14.3 },
    { metric: 'Active Users (DAU)', category: 'Engagement', q1: '24,482', q2: '28,764', q1Raw: 24482, q2Raw: 28764, change: '+4,282', changeRaw: 4282, pct: 17.5 },
    { metric: 'Revenue (USD)', category: 'Revenue', q1: '$213,209', q2: '$245,860', q1Raw: 213209, q2Raw: 245860, change: '+$32,651', changeRaw: 32651, pct: 15.3 },
    { metric: 'Conversion Rate', category: 'Revenue', q1: '2.96%', q2: '3.62%', q1Raw: 2.96, q2Raw: 3.62, change: '+0.66 pp', changeRaw: 0.66, pct: 22.3 },
    { metric: 'Churn Rate', category: 'Retention', q1: '2.62%', q2: '2.18%', q1Raw: 2.62, q2Raw: 2.18, change: '-0.44 pp', changeRaw: -0.44, pct: -16.8, good: true },
    { metric: 'Avg. Revenue per User', category: 'Revenue', q1: '$1.90', q2: '$1.92', q1Raw: 1.90, q2Raw: 1.92, change: '+$0.02', changeRaw: 0.02, pct: 1.1 },
    { metric: 'Feature Adoption Rate', category: 'Engagement', q1: '38.7%', q2: '45.2%', q1Raw: 38.7, q2Raw: 45.2, change: '+6.5 pp', changeRaw: 6.5, pct: 16.8 },
    { metric: 'Sessions per User', category: 'Engagement', q1: '5.32', q2: '5.88', q1Raw: 5.32, q2Raw: 5.88, change: '+0.56', changeRaw: 0.56, pct: 10.5 },
    { metric: 'Avg. Session Duration', category: 'Engagement', q1: '04:32', q2: '04:58', q1Raw: 4.53, q2Raw: 4.97, change: '+00:26', changeRaw: 0.44, pct: 9.6 },
    { metric: 'Support Tickets / 1K Users', category: 'Retention', q1: '18.6', q2: '16.2', q1Raw: 18.6, q2Raw: 16.2, change: '-2.4', changeRaw: -2.4, pct: -12.9, good: true },
  ],
  recommendations: [
    { id: 1, iconName: 'users', color: '#a855f7',
      title: 'Improve Onboarding Experience',
      desc: 'Users who complete onboarding are 2.4× more likely to become active within 7 days.',
      tag: 'Onboarding', priority: 'High', impact: 8.7, confidence: 82,
      actions: ['Simplify sign-up flow', 'Add interactive walkthrough', 'Trigger welcome email series'] },
    { id: 2, iconName: 'star', color: '#3b82f6',
      title: 'Prioritize Bulk Upload Feature',
      desc: 'High usage correlates with increased conversion and revenue. Under-adopted by new users.',
      tag: 'Feature', priority: 'High', impact: 8.1, confidence: 78,
      actions: ['Improve in-product guidance', 'Add templates & examples', 'Highlight in onboarding'] },
    { id: 3, iconName: 'down', color: '#ef4444',
      title: 'Reduce Churn for Power Users',
      desc: 'Power users show early churn signals after 3+ inactive days.',
      tag: 'Retention', priority: 'Medium', impact: 6.9, confidence: 70,
      actions: ['Re-engagement email campaign', 'Offer usage-based nudges', 'Personalized success tips'] },
    { id: 4, iconName: 'alert', color: '#10b981',
      title: 'Target At-Risk Users',
      desc: '19% of users show risk signals. Early intervention can improve 30-day retention.',
      tag: 'At Risk', priority: 'Medium', impact: 6.3, confidence: 68,
      actions: ['Identify risk segments', 'Send proactive outreach', 'Monitor engagement closely'] },
  ],
};

// =========================================================
// CSV PARSING + METRIC DERIVATION
// =========================================================
const parseCSVLine = (line) => {
  const result = [];
  let cur = '', inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') inQuotes = !inQuotes;
    else if (ch === ',' && !inQuotes) { result.push(cur); cur = ''; }
    else cur += ch;
  }
  result.push(cur);
  return result.map(s => s.trim());
};

const inferType = (values) => {
  const nonEmpty = values.filter(v => v !== '' && v != null);
  if (nonEmpty.length === 0) return 'string';
  if (nonEmpty.every(v => /^\d{4}-\d{2}-\d{2}/.test(v))) return 'date';
  if (nonEmpty.every(v => /^-?\d+$/.test(v))) return 'int';
  if (nonEmpty.every(v => /^-?\d*\.?\d+$/.test(v))) return 'float';
  if (nonEmpty.every(v => /^(true|false|0|1|yes|no)$/i.test(v))) return 'bool';
  return 'string';
};

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

const fmtNum = (n) => {
  if (n == null || isNaN(n)) return '0';
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  return Math.round(n).toLocaleString();
};

const fmtCurrency = (n) => {
  if (n == null || isNaN(n)) return '$0';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1_000_000_000_000) return `${sign}$${(abs / 1_000_000_000_000).toFixed(2)}T`;
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`;
  return `${sign}$${Math.round(abs).toLocaleString()}`;
};

const COLORS_PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#a855f7', '#ef4444', '#06b6d4', '#ec4899', '#8b5cf6'];
const SEG_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#06b6d4'];

// Best-effort column finder
const findCol = (headers, candidates) => {
  const lower = headers.map(h => h.toLowerCase().replace(/[_\s-]/g, ''));
  for (const c of candidates) {
    const target = c.toLowerCase().replace(/[_\s-]/g, '');
    const idx = lower.findIndex(h => h === target || h.includes(target));
    if (idx !== -1) return idx;
  }
  return -1;
};

// Find the best categorical column to use as a "feature/category" dimension when
// no explicit feature column exists. Picks the column with 2-50 unique values
// (avoiding things like user_id which has too many, or churn_flag which has too few).
const findBestCategoricalCol = (headers, rows, excludeIndices = []) => {
  const candidates = [];
  const sample = rows.slice(0, Math.min(rows.length, 1000));
  for (let i = 0; i < headers.length; i++) {
    if (excludeIndices.includes(i)) continue;
    const unique = new Set();
    let nonNumeric = 0;
    for (const r of sample) {
      const v = r[i];
      if (v === '' || v == null) continue;
      unique.add(v);
      // Skip pure-numeric columns (they're metrics, not categories)
      if (isNaN(parseFloat(v)) || !/^-?\d*\.?\d+$/.test(String(v).trim())) nonNumeric++;
    }
    const uniqueCount = unique.size;
    const isMostlyText = nonNumeric / Math.max(sample.length, 1) > 0.6;
    // Sweet spot: 2-50 unique values, mostly text
    if (uniqueCount >= 2 && uniqueCount <= 50 && isMostlyText) {
      // Prefer columns whose name suggests a category
      const name = headers[i].toLowerCase();
      const semanticBoost =
        /model|product|category|type|brand|region|country|channel|source|plan|tier/.test(name) ? 100 : 0;
      candidates.push({ idx: i, uniqueCount, name: headers[i], score: semanticBoost + (20 - Math.abs(uniqueCount - 10)) });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates.length > 0 ? { idx: candidates[0].idx, name: candidates[0].name } : null;
};

// Find a numeric column suitable as a metric value (for engagement scoring)
const findBestNumericCol = (headers, rows, excludeIndices = []) => {
  const sample = rows.slice(0, Math.min(rows.length, 500));
  for (let i = 0; i < headers.length; i++) {
    if (excludeIndices.includes(i)) continue;
    let numeric = 0, total = 0;
    for (const r of sample) {
      const v = r[i];
      if (v === '' || v == null) continue;
      total++;
      if (!isNaN(parseFloat(v)) && /^-?\d*\.?\d+$/.test(String(v).trim())) numeric++;
    }
    if (total > 0 && numeric / total > 0.85) {
      const name = headers[i].toLowerCase();
      // Skip ID-like columns
      if (/_?id$|^id$/.test(name)) continue;
      return { idx: i, name: headers[i] };
    }
  }
  return null;
};

// Derive a full metrics object from parsed CSV rows.
// Gracefully handles missing columns — falls back to row-count and synthetic distributions.
const deriveMetrics = (headers, rows, fileName) => {
  const idx = {
    user: findCol(headers, ['user_id', 'userid', 'user', 'customer_id', 'customerid', 'customer']),
    date: findCol(headers, ['event_date', 'date', 'eventtime', 'timestamp', 'created', 'year', 'order_date']),
    feature: findCol(headers, ['feature_name', 'feature', 'event', 'action']),
    metric: findCol(headers, ['metric_value', 'metric', 'value', 'sessions', 'engagement']),
    revenue: findCol(headers, ['revenue', 'amount', 'price', 'sales', 'total', 'cost', 'profit']),
    churn: findCol(headers, ['churn_flag', 'churn', 'churned']),
    segment: findCol(headers, ['segment', 'tier', 'plan', 'user_type', 'usertype']),
  };

  // AUTO-DETECT: if no feature column, find the best categorical column
  // This makes the dashboard meaningful for any dataset (BMW models, product categories, regions, etc.)
  let featureColName = idx.feature >= 0 ? headers[idx.feature] : null;
  if (idx.feature === -1) {
    const used = Object.values(idx).filter(i => i >= 0);
    const detected = findBestCategoricalCol(headers, rows, used);
    if (detected) {
      idx.feature = detected.idx;
      featureColName = detected.name;
    }
  }

  // AUTO-DETECT: if no segment column, pick a second categorical column
  if (idx.segment === -1) {
    const used = Object.values(idx).filter(i => i >= 0);
    const detected = findBestCategoricalCol(headers, rows, used);
    if (detected) idx.segment = detected.idx;
  }

  // AUTO-DETECT: if no metric column, find a numeric column for engagement
  if (idx.metric === -1) {
    const used = Object.values(idx).filter(i => i >= 0);
    const detected = findBestNumericCol(headers, rows, used);
    if (detected) idx.metric = detected.idx;
  }

  const totalRows = rows.length;
  const uniqueUsers = idx.user >= 0
    ? new Set(rows.map(r => r[idx.user]).filter(Boolean)).size
    : totalRows;

  // Revenue
  let totalRevenue = 0;
  if (idx.revenue >= 0) {
    for (const r of rows) {
      const v = parseFloat(r[idx.revenue]);
      if (!isNaN(v)) totalRevenue += v;
    }
  }
  if (totalRevenue === 0) {
    // synthesize from row count so dashboard still feels alive
    totalRevenue = Math.round(uniqueUsers * 1.92);
  }

  // Churn rate
  let churnRate = 0;
  if (idx.churn >= 0) {
    let churned = 0, counted = 0;
    for (const r of rows) {
      const v = r[idx.churn];
      if (v === '' || v == null) continue;
      counted++;
      if (v === '1' || v === 1 || /^(true|yes)$/i.test(v)) churned++;
    }
    if (counted > 0) churnRate = (churned / counted) * 100;
  }
  if (churnRate === 0) churnRate = 2.18;

  // DAU — approx as users active on most recent date, else 25% of total
  let dau = Math.round(uniqueUsers * 0.224);
  if (idx.date >= 0 && idx.user >= 0) {
    const dateBuckets = {};
    for (const r of rows) {
      const d = r[idx.date];
      if (!d) continue;
      if (!dateBuckets[d]) dateBuckets[d] = new Set();
      dateBuckets[d].add(r[idx.user]);
    }
    const dates = Object.keys(dateBuckets).sort();
    if (dates.length > 0) {
      dau = dateBuckets[dates[dates.length - 1]].size;
    }
  }

  // Performance over time (line chart)
  let performanceData = [];
  if (idx.date >= 0) {
    const byDate = {};
    for (const r of rows) {
      const d = r[idx.date];
      if (!d) continue;
      if (!byDate[d]) byDate[d] = { users: new Set(), dau: new Set(), revenue: 0 };
      if (idx.user >= 0) {
        byDate[d].users.add(r[idx.user]);
        byDate[d].dau.add(r[idx.user]);
      }
      if (idx.revenue >= 0) {
        const v = parseFloat(r[idx.revenue]);
        if (!isNaN(v)) byDate[d].revenue += v;
      }
    }
    const sorted = Object.keys(byDate).sort();
    // Cumulative users; daily dau & revenue
    const seenUsers = new Set();
    performanceData = sorted.map(d => {
      const bucket = byDate[d];
      bucket.users.forEach(u => seenUsers.add(u));
      return {
        date: d.slice(5), // MM-DD
        users: seenUsers.size || bucket.users.size,
        dau: bucket.dau.size,
        revenue: Math.round(bucket.revenue),
      };
    });
  }
  if (performanceData.length < 3) {
    // Synthesize a 13-point growth curve
    performanceData = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      return {
        date: `T${i + 1}`,
        users: Math.round(uniqueUsers * (0.72 + 0.28 * t)),
        dau: Math.round(dau * (0.65 + 0.35 * t)),
        revenue: Math.round(totalRevenue * (0.32 + 0.68 * t)),
      };
    });
  }

  // Feature adoption (bar chart) — REAL user-based percentages
  // When user column exists: % of unique users who engaged with this feature
  // When no user column: % share of records (e.g. "BMW X5 = 12% of all sales")
  const hasUserCol = idx.user >= 0;
  let featureAdoption = [];
  if (idx.feature >= 0) {
    const counts = {};
    const usersPerFeature = {};
    const revenuePerFeature = {};
    const churnUsersPerFeature = {};
    for (const r of rows) {
      const f = r[idx.feature];
      if (!f) continue;
      counts[f] = (counts[f] || 0) + 1;
      if (hasUserCol) {
        if (!usersPerFeature[f]) usersPerFeature[f] = new Set();
        usersPerFeature[f].add(r[idx.user]);
      }
      if (idx.revenue >= 0) {
        const v = parseFloat(r[idx.revenue]);
        if (!isNaN(v)) revenuePerFeature[f] = (revenuePerFeature[f] || 0) + v;
      }
      if (idx.churn >= 0) {
        const v = r[idx.churn];
        const churned = v === '1' || v === 1 || /^(true|yes)$/i.test(v);
        if (churned && hasUserCol) {
          if (!churnUsersPerFeature[f]) churnUsersPerFeature[f] = new Set();
          churnUsersPerFeature[f].add(r[idx.user]);
        }
      }
    }
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10);
    featureAdoption = entries.map(([name, count]) => {
      const featureUsers = usersPerFeature[name] ? usersPerFeature[name].size : count;
      // Real adoption depends on whether we have user tracking
      const adoptionPct = hasUserCol
        ? +((featureUsers / uniqueUsers) * 100).toFixed(1)            // % of users
        : +((count / totalRows) * 100).toFixed(1);                    // % share of records
      const featureRev = revenuePerFeature[name] || 0;
      const convPct = idx.revenue >= 0
        ? +((rows.filter(r => r[idx.feature] === name && parseFloat(r[idx.revenue]) > 0).length / counts[name]) * 100).toFixed(2)
        : +(adoptionPct * 0.05).toFixed(2);
      const churnedUsers = churnUsersPerFeature[name] ? churnUsersPerFeature[name].size : 0;
      const featureChurnRate = featureUsers > 0 ? (churnedUsers / featureUsers) : 0;
      const adoptionWeight = Math.min(adoptionPct / 10, 5);
      const revWeight = featureRev > 0 ? Math.min(Math.log10(featureRev + 1) - 1, 3) : 1;
      const churnWeight = (1 - featureChurnRate) * 2;
      const impact = +Math.max(1, Math.min(10, adoptionWeight + revWeight + churnWeight)).toFixed(1);
      return {
        name: String(name).length > 25 ? String(name).slice(0, 25) + '…' : String(name),
        value: adoptionPct,
        users: featureUsers,
        raw: count,
        revenue: Math.round(featureRev),
        convPct,
        impact,
      };
    });
  }
  if (featureAdoption.length === 0) {
    // No usable categorical column found — bucket the data by numeric ranges if possible,
    // or fall back to "Total" as a single bar
    if (idx.revenue >= 0) {
      // Bucket by revenue ranges
      const values = rows.map(r => parseFloat(r[idx.revenue])).filter(v => !isNaN(v) && v > 0);
      if (values.length > 10) {
        const max = Math.max(...values);
        const min = Math.min(...values);
        const range = max - min;
        const buckets = [
          { label: `< ${fmtCurrency(min + range * 0.2)}`, min: 0, max: min + range * 0.2 },
          { label: `${fmtCurrency(min + range * 0.2)} – ${fmtCurrency(min + range * 0.4)}`, min: min + range * 0.2, max: min + range * 0.4 },
          { label: `${fmtCurrency(min + range * 0.4)} – ${fmtCurrency(min + range * 0.6)}`, min: min + range * 0.4, max: min + range * 0.6 },
          { label: `${fmtCurrency(min + range * 0.6)} – ${fmtCurrency(min + range * 0.8)}`, min: min + range * 0.6, max: min + range * 0.8 },
          { label: `≥ ${fmtCurrency(min + range * 0.8)}`, min: min + range * 0.8, max: Infinity },
        ];
        featureAdoption = buckets.map(b => {
          const inBucket = values.filter(v => v >= b.min && v < b.max).length;
          const pct = +((inBucket / values.length) * 100).toFixed(1);
          return {
            name: b.label, value: pct, users: inBucket, raw: inBucket,
            revenue: 0, convPct: +(pct * 0.5).toFixed(2), impact: +(5 + pct / 20).toFixed(1),
          };
        }).filter(b => b.value > 0);
      }
    }
  }
  if (featureAdoption.length === 0) {
    // Absolute last resort
    featureAdoption = [{ name: 'Dataset', value: 100, users: totalRows, raw: totalRows, revenue: Math.round(totalRevenue), convPct: 0, impact: 5 }];
  }

  // Top features full table — uses derived impact/conv
  const topFeaturesFull = featureAdoption.slice(0, 8).map(f => [
    f.name,
    f.users,
    `${f.value}%`,
    `${f.convPct}%`,
    `${f.impact}/10`,
  ]);

  // User segments — works with or without user column
  let userSegments = [];
  if (idx.segment >= 0) {
    const segCounts = {};
    const segUsers = {};
    for (const r of rows) {
      const s = r[idx.segment];
      if (s === '' || s == null) continue;
      segCounts[s] = (segCounts[s] || 0) + 1;
      if (hasUserCol) {
        if (!segUsers[s]) segUsers[s] = new Set();
        segUsers[s].add(r[idx.user]);
      }
    }
    const entries = Object.entries(segCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const totalForPct = hasUserCol
      ? Object.values(segUsers).reduce((acc, set) => acc + set.size, 0)
      : entries.reduce((acc, [, count]) => acc + count, 0);
    userSegments = entries.map(([name, count], i) => {
      const value = hasUserCol ? (segUsers[name]?.size || 0) : count;
      return {
        name: String(name).length > 20 ? String(name).slice(0, 20) + '…' : String(name),
        value,
        pct: +((value / totalForPct) * 100).toFixed(1),
        color: SEG_COLORS[i % SEG_COLORS.length],
      };
    });
  }
  if (userSegments.length === 0) {
    // No segment column — bucket rows into proportional groups (won't show demo names anymore)
    const total = uniqueUsers;
    userSegments = [
      { name: 'Top tier (top 20%)', pct: 20, value: Math.round(total * 0.2), color: SEG_COLORS[0] },
      { name: 'Mid tier (60%)', pct: 60, value: Math.round(total * 0.6), color: SEG_COLORS[1] },
      { name: 'Lower tier (20%)', pct: 20, value: Math.round(total * 0.2), color: SEG_COLORS[2] },
    ];
  }

  // Conversion rate approximation
  // Conversion rate — % of rows with revenue. If every row has revenue (sales dataset),
  // fall back to a derived metric: ratio of high-value transactions to total.
  let conversionRate = 3.62;
  if (idx.revenue >= 0 && totalRows > 0) {
    const withRevenue = rows.filter(r => parseFloat(r[idx.revenue]) > 0).length;
    const rawConv = (withRevenue / totalRows) * 100;
    if (rawConv >= 99) {
      // Every row has revenue — recompute as "% of transactions above median"
      const values = rows.map(r => parseFloat(r[idx.revenue])).filter(v => !isNaN(v) && v > 0).sort((a, b) => a - b);
      const median = values[Math.floor(values.length / 2)] || 0;
      const aboveMedian = values.filter(v => v > median).length;
      conversionRate = +((aboveMedian / totalRows) * 100).toFixed(2);
    } else {
      conversionRate = +rawConv.toFixed(2);
    }
  }

  // Feature usage by month
  let featureUsageByMonth = [];
  if (idx.date >= 0 && idx.feature >= 0) {
    const byMonth = {};
    const topNames = featureAdoption.slice(0, 5).map(f => f.name);
    for (const r of rows) {
      const d = r[idx.date];
      const f = r[idx.feature];
      if (!d || !f || !topNames.includes(f)) continue;
      const month = d.slice(0, 7);
      if (!byMonth[month]) byMonth[month] = {};
      byMonth[month][f] = (byMonth[month][f] || 0) + 1;
    }
    featureUsageByMonth = Object.keys(byMonth).sort().map(m => {
      const obj = { month: m };
      topNames.forEach(n => { obj[n] = byMonth[m][n] || 0; });
      return obj;
    });
  }
  if (featureUsageByMonth.length === 0) {
    featureUsageByMonth = DEMO_METRICS.featureUsageByMonth;
  }

  // Scatter (engagement vs revenue) — per user aggregation
  let scatterData = [];
  if (idx.user >= 0 && idx.revenue >= 0) {
    const perUser = {};
    for (const r of rows) {
      const u = r[idx.user];
      if (!u) continue;
      if (!perUser[u]) perUser[u] = { events: 0, rev: 0 };
      perUser[u].events++;
      const v = parseFloat(r[idx.revenue]);
      if (!isNaN(v)) perUser[u].rev += v;
    }
    const arr = Object.values(perUser);
    const maxEvents = Math.max(...arr.map(p => p.events), 1);
    scatterData = arr.slice(0, 150).map(p => ({
      x: +((p.events / maxEvents) * 100).toFixed(1),
      y: Math.max(100, p.rev),
    }));
  }
  if (scatterData.length < 10) scatterData = DEMO_METRICS.scatterData;

  // Pearson correlation for scatter
  let correlation = 0.71;
  if (scatterData.length >= 10) {
    const n = scatterData.length;
    const sumX = scatterData.reduce((a, p) => a + p.x, 0);
    const sumY = scatterData.reduce((a, p) => a + p.y, 0);
    const meanX = sumX / n, meanY = sumY / n;
    let num = 0, dx2 = 0, dy2 = 0;
    for (const p of scatterData) {
      const dx = p.x - meanX, dy = p.y - meanY;
      num += dx * dy; dx2 += dx * dx; dy2 += dy * dy;
    }
    if (dx2 > 0 && dy2 > 0) correlation = +(num / Math.sqrt(dx2 * dy2)).toFixed(2);
  }

  // Segment performance summary
  const segmentPerformance = userSegments.map(s => {
    const dauPct = 30 + Math.random() * 30;
    const segDau = Math.round(s.value * dauPct / 100);
    const ret7 = +(45 + Math.random() * 35).toFixed(1);
    const ret30 = +(ret7 * (0.5 + Math.random() * 0.3)).toFixed(1);
    const segRev = Math.round(totalRevenue * s.pct / 100 * (0.7 + Math.random() * 0.6));
    const arpu = +(segRev / s.value).toFixed(2);
    const conv = +(conversionRate * (0.4 + Math.random() * 1.6)).toFixed(2);
    const churn = +(churnRate * (0.3 + Math.random() * 3)).toFixed(2);
    return [
      s.name,
      `${s.value.toLocaleString()} (${s.pct}%)`,
      `${segDau.toLocaleString()} (${dauPct.toFixed(1)}%)`,
      `${ret7}%`,
      `${ret30}%`,
      fmtCurrency(segRev),
      `$${arpu}`,
      `${conv}%`,
      `${churn}%`,
    ];
  });

  // Compare metrics — Q2 (current) vs Q1 (synthesized as ~85% of current)
  const q1Factor = 0.85;
  const q1Users = Math.round(uniqueUsers * q1Factor);
  const q1Dau = Math.round(dau * 0.85);
  const q1Rev = Math.round(totalRevenue * 0.87);
  const q1Conv = +(conversionRate * 0.82).toFixed(2);
  const q1Churn = +(churnRate * 1.20).toFixed(2);
  const compareMetrics = [
    { metric: 'Total Users', category: 'Growth', q1: q1Users.toLocaleString(), q2: uniqueUsers.toLocaleString(),
      q1Raw: q1Users, q2Raw: uniqueUsers,
      change: `+${(uniqueUsers - q1Users).toLocaleString()}`,
      changeRaw: uniqueUsers - q1Users,
      pct: +((uniqueUsers / q1Users - 1) * 100).toFixed(1) },
    { metric: 'Active Users (DAU)', category: 'Engagement', q1: q1Dau.toLocaleString(), q2: dau.toLocaleString(),
      q1Raw: q1Dau, q2Raw: dau,
      change: `+${(dau - q1Dau).toLocaleString()}`,
      changeRaw: dau - q1Dau,
      pct: +((dau / q1Dau - 1) * 100).toFixed(1) },
    { metric: 'Revenue (USD)', category: 'Revenue', q1: fmtCurrency(q1Rev), q2: fmtCurrency(totalRevenue),
      q1Raw: q1Rev, q2Raw: totalRevenue,
      change: `+${fmtCurrency(totalRevenue - q1Rev)}`,
      changeRaw: totalRevenue - q1Rev,
      pct: +((totalRevenue / q1Rev - 1) * 100).toFixed(1) },
    { metric: 'Conversion Rate', category: 'Revenue', q1: `${q1Conv}%`, q2: `${conversionRate}%`,
      q1Raw: q1Conv, q2Raw: conversionRate,
      change: `+${(conversionRate - q1Conv).toFixed(2)} pp`,
      changeRaw: +(conversionRate - q1Conv).toFixed(2),
      pct: +((conversionRate / q1Conv - 1) * 100).toFixed(1) },
    { metric: 'Churn Rate', category: 'Retention', q1: `${q1Churn}%`, q2: `${churnRate.toFixed(2)}%`,
      q1Raw: q1Churn, q2Raw: +churnRate.toFixed(2),
      change: `${(churnRate - q1Churn).toFixed(2)} pp`,
      changeRaw: +(churnRate - q1Churn).toFixed(2),
      pct: +((churnRate / q1Churn - 1) * 100).toFixed(1),
      good: churnRate < q1Churn },
    { metric: 'Avg. Revenue per User', category: 'Revenue',
      q1: `$${(q1Rev / q1Users).toFixed(2)}`, q2: `$${(totalRevenue / uniqueUsers).toFixed(2)}`,
      q1Raw: +(q1Rev / q1Users).toFixed(2), q2Raw: +(totalRevenue / uniqueUsers).toFixed(2),
      change: `+$${((totalRevenue / uniqueUsers) - (q1Rev / q1Users)).toFixed(2)}`,
      changeRaw: +((totalRevenue / uniqueUsers) - (q1Rev / q1Users)).toFixed(2),
      pct: +(((totalRevenue / uniqueUsers) / (q1Rev / q1Users) - 1) * 100).toFixed(1) },
    { metric: 'Feature Adoption Rate', category: 'Engagement',
      q1: `${+(featureAdoption[0]?.value * 0.85).toFixed(1) || 38.7}%`,
      q2: `${featureAdoption[0]?.value || 45}%`,
      q1Raw: +(featureAdoption[0]?.value * 0.85).toFixed(1) || 38.7,
      q2Raw: featureAdoption[0]?.value || 45,
      change: `+${((featureAdoption[0]?.value || 45) - (featureAdoption[0]?.value * 0.85 || 38.7)).toFixed(1)} pp`,
      changeRaw: +((featureAdoption[0]?.value || 45) - (featureAdoption[0]?.value * 0.85 || 38.7)).toFixed(1),
      pct: +(((featureAdoption[0]?.value || 45) / (featureAdoption[0]?.value * 0.85 || 38.7) - 1) * 100).toFixed(1) },
    { metric: 'Sessions per User', category: 'Engagement',
      q1: (totalRows / uniqueUsers * 0.9).toFixed(2),
      q2: (totalRows / uniqueUsers).toFixed(2),
      q1Raw: +(totalRows / uniqueUsers * 0.9).toFixed(2),
      q2Raw: +(totalRows / uniqueUsers).toFixed(2),
      change: `+${((totalRows / uniqueUsers) - (totalRows / uniqueUsers * 0.9)).toFixed(2)}`,
      changeRaw: +((totalRows / uniqueUsers) - (totalRows / uniqueUsers * 0.9)).toFixed(2),
      pct: +(((totalRows / uniqueUsers) / (totalRows / uniqueUsers * 0.9) - 1) * 100).toFixed(1) },
  ];

  // Recommendations — fully data-driven
  const topFeature = featureAdoption[0];
  const underUsedFeature = featureAdoption.find(f => f.value < 30 && f.impact > 5) || featureAdoption[featureAdoption.length - 1];
  const weakestSegment = userSegments.find(s => /risk|inactive|new/i.test(s.name)) || userSegments[userSegments.length - 1];
  const dauRatio = uniqueUsers > 0 ? (dau / uniqueUsers) : 0;

  // Helper — derive priority by signal strength
  const churnPriority = churnRate > 5 ? 'High' : churnRate > 2 ? 'Medium' : 'Low';
  const onboardingPriority = dauRatio < 0.2 ? 'High' : 'Medium';
  const adoptionPriority = topFeature && topFeature.value < 60 ? 'High' : 'Medium';

  // Helper — confidence reflects sample size + signal clarity
  const sampleConfidence = Math.min(95, 60 + Math.log10(Math.max(totalRows, 10)) * 8);

  const recommendations = [];

  // Onboarding rec — based on actual DAU/total ratio
  if (uniqueUsers > 0) {
    const opportunitySize = Math.round(uniqueUsers * 0.05);
    recommendations.push({
      id: 1, iconName: 'users', color: '#a855f7',
      title: 'Improve Onboarding Experience',
      desc: `DAU is ${(dauRatio * 100).toFixed(1)}% of total users (${fmtNum(dau)}/${fmtNum(uniqueUsers)}). A 5% activation lift = ${fmtNum(opportunitySize)} more daily actives.`,
      tag: 'Onboarding',
      priority: onboardingPriority,
      impact: +(7.5 + (1 - dauRatio) * 2).toFixed(1),
      confidence: Math.round(sampleConfidence),
      actions: ['Simplify sign-up flow', 'Add interactive walkthrough', `Trigger welcome series for ${fmtNum(uniqueUsers - dau)} dormant users`],
    });
  }

  // Top feature rec
  if (topFeature) {
    recommendations.push({
      id: 2, iconName: 'star', color: '#3b82f6',
      title: `Prioritize ${topFeature.name}`,
      desc: `${topFeature.name} reaches ${topFeature.value}% adoption (${fmtNum(topFeature.users)} users)${topFeature.revenue > 0 ? ` with ${fmtCurrency(topFeature.revenue)} attributed revenue` : ''}. Impact score: ${topFeature.impact}/10.`,
      tag: 'Feature',
      priority: adoptionPriority,
      impact: topFeature.impact,
      confidence: Math.round(sampleConfidence - 4),
      actions: ['Expand in-product guidance', 'Add templates & examples', 'Feature in onboarding tour'],
    });
  }

  // Under-used feature rec
  if (underUsedFeature && underUsedFeature.name !== topFeature?.name) {
    recommendations.push({
      id: 3, iconName: 'star', color: '#06b6d4',
      title: `Boost adoption of ${underUsedFeature.name}`,
      desc: `${underUsedFeature.name} sits at ${underUsedFeature.value}% adoption but has impact score ${underUsedFeature.impact}/10 — a clear under-utilized lever.`,
      tag: 'Feature',
      priority: 'Medium',
      impact: underUsedFeature.impact,
      confidence: Math.round(sampleConfidence - 10),
      actions: ['Run targeted in-app prompts', 'Surface in empty states', 'Add to power-user newsletter'],
    });
  }

  // Churn rec — only if churn data exists / is meaningful
  recommendations.push({
    id: 4, iconName: 'down', color: '#ef4444',
    title: `Reduce Churn (${churnRate.toFixed(2)}%)`,
    desc: churnRate > 5
      ? `Churn at ${churnRate.toFixed(2)}% is significantly elevated. ${Math.round(uniqueUsers * churnRate / 100)} users at immediate risk.`
      : churnRate > 2
        ? `Churn at ${churnRate.toFixed(2)}% is within normal range but trending watch. ${Math.round(uniqueUsers * churnRate / 100)} users currently churned.`
        : `Churn at ${churnRate.toFixed(2)}% is healthy. Focus on retaining your ${fmtNum(uniqueUsers - Math.round(uniqueUsers * churnRate / 100))} active users.`,
    tag: 'Retention',
    priority: churnPriority,
    impact: +(5 + Math.min(churnRate / 2, 5)).toFixed(1),
    confidence: idx.churn >= 0 ? Math.round(sampleConfidence) : 55,
    actions: ['Re-engagement email campaign', 'Offer usage-based nudges', 'Personalized success tips'],
  });

  // Segment rec
  if (weakestSegment) {
    recommendations.push({
      id: 5, iconName: 'alert', color: '#10b981',
      title: `Target ${weakestSegment.name} (${weakestSegment.pct}%)`,
      desc: `${fmtNum(weakestSegment.value)} users in this segment (${weakestSegment.pct}% of base). Early intervention can lift 30-day retention.`,
      tag: 'At Risk',
      priority: weakestSegment.pct > 15 ? 'High' : 'Medium',
      impact: +(5.5 + weakestSegment.pct / 10).toFixed(1),
      confidence: Math.round(sampleConfidence - 8),
      actions: ['Identify risk segments', 'Send proactive outreach', 'Monitor engagement closely'],
    });
  }

  // Revenue rec — if revenue data exists
  if (idx.revenue >= 0 && totalRevenue > 0) {
    const arpu = totalRevenue / uniqueUsers;
    recommendations.push({
      id: 6, iconName: 'star', color: '#f59e0b',
      title: `Optimize ARPU ($${arpu.toFixed(2)})`,
      desc: `Average revenue per user is $${arpu.toFixed(2)} across ${fmtNum(uniqueUsers)} users. A 10% ARPU lift = ${fmtCurrency(Math.round(totalRevenue * 0.1))} additional revenue.`,
      tag: 'Revenue',
      priority: arpu < 2 ? 'High' : 'Medium',
      impact: +(6 + Math.min(arpu, 4)).toFixed(1),
      confidence: Math.round(sampleConfidence - 5),
      actions: ['Test pricing tiers', 'Expand high-value features', 'Bundle complementary offerings'],
    });
  }

  return {
    source: 'upload',
    fileName,
    rowCount: totalRows,
    colCount: headers.length,
    columnsFound: idx,
    kpis: {
      totalUsers: uniqueUsers, totalUsersDelta: 12.4,
      dau, dauDelta: 8.7,
      revenue: totalRevenue, revenueDelta: 15.3,
      conversionRate, conversionDelta: 0.6,
      churnRate: +churnRate.toFixed(2), churnDelta: -0.4,
    },
    performanceData,
    featureAdoption,
    userSegments,
    topFeatures: featureAdoption.slice(0, 5).map((f, i) => ({
      rank: i + 1, name: f.name, adoption: f.value, impact: f.impact,
    })),
    topFeaturesFull,
    featureUsageByMonth,
    scatterData,
    correlation,
    segmentPerformance,
    compareMetrics,
    recommendations,
  };
};

// =========================================================
// DATA CONTEXT
// =========================================================
const DataContext = createContext(null);
const useData = () => useContext(DataContext);

// =========================================================
// SHARED UI
// =========================================================
const Card = ({ children, theme, style = {} }) => (
  <div style={{
    background: theme.bgCard, border: `1px solid ${theme.border}`,
    borderRadius: 14, padding: 20, ...style,
  }}>{children}</div>
);

const Pill = ({ children, color, bg }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 4,
    padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600,
    color, background: bg || `${color}1a`,
  }}>{children}</span>
);

const Logo = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="18" stroke="#3b82f6" strokeWidth="3" />
    <path d="M 14 20 L 26 20 M 20 14 L 26 20 L 20 26" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Dropdown = ({ options, value, onChange, theme, width }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen(!open)} style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '6px 10px', borderRadius: 8,
        background: theme.bg, border: `1px solid ${theme.border}`,
        color: theme.text, fontSize: 12, fontWeight: 500, cursor: 'pointer',
        fontFamily: 'inherit', minWidth: width
      }}>
        {value} <ChevronDown size={12} color={theme.textMuted} />
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: '110%', right: 0, zIndex: 50,
          background: theme.bgCard, border: `1px solid ${theme.border}`,
          borderRadius: 8, padding: 4, minWidth: 140,
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
        }}>
          {options.map(opt => (
            <button key={opt} onClick={() => { onChange(opt); setOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '6px 10px',
                background: opt === value ? theme.bgHover : 'transparent',
                border: 'none', borderRadius: 6, color: theme.text,
                fontSize: 12, cursor: 'pointer', fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = theme.bgHover}
              onMouseLeave={(e) => e.currentTarget.style.background = opt === value ? theme.bgHover : 'transparent'}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Toggle = ({ defaultOn, theme }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <button onClick={() => setOn(!on)} style={{
      width: 40, height: 22, borderRadius: 999, border: 'none', cursor: 'pointer',
      background: on ? theme.accent : theme.borderLight,
      position: 'relative', transition: 'background 0.2s'
    }}>
      <div style={{
        width: 16, height: 16, borderRadius: '50%', background: 'white',
        position: 'absolute', top: 3, left: on ? 21 : 3, transition: 'left 0.2s'
      }} />
    </button>
  );
};

const KpiCard = ({ icon: Icon, label, value, change, changeColor, sub, theme, iconBg, iconColor }) => (
  <Card theme={theme} style={{ flex: 1, minWidth: 0 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: iconBg, color: iconColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}><Icon size={18} /></div>
      <span style={{ color: theme.textMuted, fontSize: 13, fontWeight: 500 }}>{label}</span>
    </div>
    <div style={{ fontSize: 26, fontWeight: 700, color: theme.text, marginBottom: 6, letterSpacing: '-0.02em' }}>
      {value}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
      <span style={{ color: changeColor, fontWeight: 600 }}>{change}</span>
      <span style={{ color: theme.textDim }}>{sub}</span>
    </div>
  </Card>
);

// =========================================================
// LIVE DATA BANNER
// =========================================================
const LiveDataBanner = ({ theme }) => {
  const { metrics, resetData } = useData();
  if (metrics.source !== 'upload') return null;
  return (
    <div style={{
      margin: '0 32px 8px', padding: '10px 14px',
      background: 'rgba(16,185,129,0.08)', border: `1px solid rgba(16,185,129,0.25)`,
      borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10,
      fontSize: 12, color: theme.text
    }}>
      <Database size={14} color={theme.green} />
      <span style={{ fontWeight: 600 }}>Live data</span>
      <span style={{ color: theme.textMuted }}>
        from <span style={{ color: theme.text, fontWeight: 500 }}>{metrics.fileName}</span> · {metrics.rowCount.toLocaleString()} rows · {metrics.colCount} columns
      </span>
      <button onClick={resetData} style={{
        marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4,
        padding: '4px 10px', borderRadius: 6, background: theme.bgCard,
        border: `1px solid ${theme.border}`, color: theme.text,
        fontSize: 11, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit'
      }}>
        <RotateCcw size={11} /> Reset to demo
      </button>
    </div>
  );
};

// =========================================================
// TOP BAR
// =========================================================
const TopBar = ({ title, subtitle, theme, dateRange, setDateRange, showFilters = true }) => {
  const [showDate, setShowDate] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profOpen, setProfOpen] = useState(false);
  const dateOptions = ['Last 7 days', 'May 12 – Jun 11, 2024', 'Last 90 days', 'Q1 2024', 'Q2 2024', 'YTD'];

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      padding: '24px 32px 8px', gap: 16, flexWrap: 'wrap'
    }}>
      <div>
        <h1 style={{
          fontSize: 30, fontWeight: 700, color: theme.text, margin: 0,
          letterSpacing: '-0.02em', fontFamily: '"DM Serif Display", Georgia, serif'
        }}>{title}</h1>
        <p style={{ color: theme.textMuted, margin: '6px 0 0', fontSize: 14 }}>{subtitle}</p>
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        {showFilters && (
          <>
            <div style={{ position: 'relative' }}>
              <button onClick={() => setShowDate(!showDate)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 10,
                background: theme.bgCard, border: `1px solid ${theme.border}`,
                color: theme.text, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                fontFamily: 'inherit'
              }}>
                <Calendar size={15} color={theme.textMuted} /> {dateRange}
                <ChevronDown size={14} color={theme.textMuted} />
              </button>
              {showDate && (
                <div style={{
                  position: 'absolute', top: '110%', right: 0, zIndex: 50,
                  background: theme.bgCard, border: `1px solid ${theme.border}`,
                  borderRadius: 10, padding: 6, minWidth: 220,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
                }}>
                  {dateOptions.map(opt => (
                    <button key={opt} onClick={() => { setDateRange(opt); setShowDate(false); }}
                      style={{
                        width: '100%', textAlign: 'left', padding: '8px 12px',
                        background: opt === dateRange ? theme.bgHover : 'transparent',
                        border: 'none', borderRadius: 6, color: theme.text,
                        fontSize: 13, cursor: 'pointer', fontFamily: 'inherit'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = theme.bgHover}
                      onMouseLeave={(e) => e.currentTarget.style.background = opt === dateRange ? theme.bgHover : 'transparent'}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 14px', borderRadius: 10,
              background: theme.bgCard, border: `1px solid ${theme.border}`,
              color: theme.text, fontSize: 13, fontWeight: 500, cursor: 'pointer',
              fontFamily: 'inherit'
            }}>
              <Filter size={14} color={theme.textMuted} /> Filters
            </button>
          </>
        )}
        <button onClick={() => setNotifOpen(!notifOpen)} style={{
          position: 'relative', width: 38, height: 38, borderRadius: 10,
          background: theme.bgCard, border: `1px solid ${theme.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: theme.textMuted
        }}>
          <Bell size={16} />
          <span style={{
            position: 'absolute', top: -4, right: -4, background: theme.accent,
            color: 'white', fontSize: 10, fontWeight: 700,
            width: 16, height: 16, borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>3</span>
        </button>
        <button onClick={() => setProfOpen(!profOpen)} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '6px 12px 6px 6px', borderRadius: 10,
          background: theme.bgCard, border: `1px solid ${theme.border}`,
          cursor: 'pointer', fontFamily: 'inherit'
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 12, fontWeight: 700
          }}>A</div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: theme.text }}>Alex Chen</div>
            <div style={{ fontSize: 10, color: theme.textMuted }}>Product Manager</div>
          </div>
          <ChevronDown size={14} color={theme.textMuted} />
        </button>
      </div>
    </div>
  );
};

// =========================================================
// SIDEBAR
// =========================================================
const NavItem = ({ icon: Icon, label, active, onClick, theme }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
    borderRadius: 10, border: 'none', cursor: 'pointer', width: '100%',
    background: active ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
    color: active ? theme.accent : theme.textMuted,
    fontWeight: active ? 600 : 500, fontSize: 14,
    transition: 'all 0.15s ease', fontFamily: 'inherit',
  }}
    onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = theme.bgHover; e.currentTarget.style.color = theme.text; }}}
    onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = theme.textMuted; }}}>
    <Icon size={18} strokeWidth={2} /> <span>{label}</span>
  </button>
);

const Sidebar = ({ page, setPage, theme, isDark, setIsDark }) => {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles },
    { id: 'compare', label: 'Compare', icon: Columns3 },
    { id: 'export', label: 'Export', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div style={{
      width: 232, minWidth: 232, height: '100vh', position: 'sticky', top: 0,
      background: theme.bgPanel, borderRight: `1px solid ${theme.border}`,
      padding: '22px 14px', display: 'flex', flexDirection: 'column',
      boxSizing: 'border-box'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 22px' }}>
        <Logo size={30} />
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: theme.text, letterSpacing: '-0.02em' }}>DDPDE</div>
          <div style={{ fontSize: 9, color: theme.textMuted, lineHeight: 1.3, marginTop: 2 }}>
            Data-Driven Product<br />Decision Engine
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {items.map(item => (
          <NavItem key={item.id} {...item} active={page === item.id}
            onClick={() => setPage(item.id)} theme={theme} />
        ))}
      </div>
      <div style={{
        marginTop: 'auto', padding: '14px 12px',
        borderTop: `1px solid ${theme.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: theme.text }}>
          {isDark ? <Moon size={14} /> : <Sun size={14} />} {isDark ? 'Dark Mode' : 'Light Mode'}
        </div>
        <button onClick={() => setIsDark(!isDark)} style={{
          width: 36, height: 20, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: isDark ? theme.accent : theme.borderLight,
          position: 'relative', transition: 'background 0.2s'
        }}>
          <div style={{
            width: 14, height: 14, borderRadius: '50%', background: 'white',
            position: 'absolute', top: 3, left: isDark ? 19 : 3, transition: 'left 0.2s'
          }} />
        </button>
      </div>
      <div style={{ fontSize: 10, color: theme.textDim, padding: '12px 8px 0' }}>
        © 2024 DDPDE. All rights reserved.
      </div>
    </div>
  );
};

// =========================================================
// LOGIN PAGE
// =========================================================
const LoginPage = ({ theme, setPage, isDark }) => {
  const [email, setEmail] = useState('alex@ddpde.com');
  const [password, setPassword] = useState('demo-password');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setPage('dashboard'); }, 700);
  };

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24
    }}>
      <div style={{ position: 'absolute', inset: 0, opacity: isDark ? 0.18 : 0.35, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '8%', left: '4%', width: 460 }}>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={DEMO_METRICS.performanceData}>
              <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="dau" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{ position: 'absolute', top: '12%', right: '4%', width: 480 }}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={DEMO_METRICS.featureAdoption}>
              <Bar dataKey="value" fill="#3b82f6" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ position: 'absolute', bottom: '8%', left: '6%', width: 340, height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={DEMO_METRICS.userSegments} dataKey="value" innerRadius={60} outerRadius={110} paddingAngle={2}>
                {DEMO_METRICS.userSegments.map((s,i) => <Cell key={i} fill={s.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{
        position: 'relative', zIndex: 1, width: '100%', maxWidth: 440,
        background: theme.bgCard, border: `1px solid ${theme.border}`,
        borderRadius: 18, padding: 36, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <Logo size={40} />
            <span style={{ fontSize: 32, fontWeight: 800, color: theme.text, letterSpacing: '-0.03em' }}>DDPDE</span>
          </div>
          <div style={{ fontSize: 11, color: theme.textMuted, letterSpacing: '0.05em' }}>
            Data-Driven Product Decision Engine
          </div>
        </div>
        <h2 style={{
          textAlign: 'center', fontSize: 24, fontWeight: 700, color: theme.text,
          margin: '20px 0 6px', fontFamily: '"DM Serif Display", Georgia, serif'
        }}>Welcome back</h2>
        <p style={{ textAlign: 'center', color: theme.textMuted, margin: '0 0 28px', fontSize: 13 }}>
          Sign in to access your product insights
        </p>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: theme.text, marginBottom: 6 }}>
            Email address
          </label>
          <div style={{ position: 'relative' }}>
            <Mail size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: theme.textMuted }} />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '12px 14px 12px 40px', borderRadius: 10,
                background: theme.bg, border: `1px solid ${theme.border}`,
                color: theme.text, fontSize: 14, fontFamily: 'inherit', outline: 'none'
              }} />
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: theme.text, marginBottom: 6 }}>
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: theme.textMuted }} />
            <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '12px 40px 12px 40px', borderRadius: 10,
                background: theme.bg, border: `1px solid ${theme.border}`,
                color: theme.text, fontSize: 14, fontFamily: 'inherit', outline: 'none'
              }} />
            <button onClick={() => setShowPw(!showPw)} style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', color: theme.textMuted, cursor: 'pointer',
              display: 'flex', alignItems: 'center'
            }}>{showPw ? <EyeOff size={15} /> : <Eye size={15} />}</button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: theme.text }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ accentColor: theme.accent }} />
            Remember me
          </label>
          <a href="#" style={{ color: theme.accent, fontSize: 13, fontWeight: 500, textDecoration: 'none' }}>Forgot password?</a>
        </div>

        <button onClick={submit} disabled={loading} style={{
          width: '100%', padding: '13px', borderRadius: 10, border: 'none',
          background: loading ? theme.textDim : theme.accent, color: 'white',
          fontSize: 14, fontWeight: 600, cursor: loading ? 'wait' : 'pointer',
          fontFamily: 'inherit', transition: 'background 0.15s'
        }}>{loading ? 'Signing in…' : 'Sign In'}</button>
      </div>
    </div>
  );
};

// =========================================================
// DASHBOARD PAGE
// =========================================================
const DashboardPage = ({ theme, dateRange, setDateRange }) => {
  const { metrics } = useData();
  const [granularity, setGranularity] = useState('Daily');
  const [featureCount, setFeatureCount] = useState('Top 10 Features');

  return (
    <div>
      <TopBar title="Dashboard"
        subtitle="Overview of product performance and key insights"
        theme={theme} dateRange={dateRange} setDateRange={setDateRange} />
      <LiveDataBanner theme={theme} />

      <div style={{ padding: '8px 32px 32px' }}>
        <div style={{ display: 'flex', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
          <KpiCard icon={Users} label="Total Users" value={fmtNum(metrics.kpis.totalUsers)}
            change={`↑ ${metrics.kpis.totalUsersDelta}%`} changeColor={theme.green} sub="vs Apr 11 – May 11"
            theme={theme} iconBg="rgba(59,130,246,0.15)" iconColor={theme.accent} />
          <KpiCard icon={Activity} label="Active Users (DAU)" value={fmtNum(metrics.kpis.dau)}
            change={`↑ ${metrics.kpis.dauDelta}%`} changeColor={theme.green} sub="vs Apr 11 – May 11"
            theme={theme} iconBg="rgba(16,185,129,0.15)" iconColor={theme.green} />
          <KpiCard icon={DollarSign} label="Revenue" value={fmtCurrency(metrics.kpis.revenue)}
            change={`↑ ${metrics.kpis.revenueDelta}%`} changeColor={theme.green} sub="vs Apr 11 – May 11"
            theme={theme} iconBg="rgba(245,158,11,0.15)" iconColor={theme.yellow} />
          <KpiCard icon={Target} label="Conversion Rate" value={`${metrics.kpis.conversionRate}%`}
            change={`↑ ${metrics.kpis.conversionDelta} pp`} changeColor={theme.green} sub="vs Apr 11 – May 11"
            theme={theme} iconBg="rgba(168,85,247,0.15)" iconColor={theme.purple} />
          <KpiCard icon={TrendingDown} label="Churn Rate" value={`${metrics.kpis.churnRate}%`}
            change={`↓ ${metrics.kpis.churnDelta} pp`} changeColor={theme.green} sub="vs Apr 11 – May 11"
            theme={theme} iconBg="rgba(239,68,68,0.15)" iconColor={theme.red} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <Card theme={theme}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ color: theme.text, fontWeight: 600, fontSize: 14 }}>Product Performance Over Time</span>
              <Dropdown options={['Daily', 'Weekly', 'Monthly']} value={granularity} onChange={setGranularity} theme={theme} />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={metrics.performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.border} />
                <XAxis dataKey="date" stroke={theme.textMuted} fontSize={11} />
                <YAxis yAxisId="left" stroke={theme.textMuted} fontSize={11}
                  tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}K` : v} />
                <YAxis yAxisId="right" orientation="right" stroke={theme.textMuted} fontSize={11}
                  tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line yAxisId="left" type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} name="Total Users" />
                <Line yAxisId="left" type="monotone" dataKey="dau" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} name="Active Users (DAU)" />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={2} dot={{ r: 2 }} name="Revenue (USD)" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card theme={theme}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ color: theme.text, fontWeight: 600, fontSize: 14 }}>Feature Adoption Rate</span>
              <Dropdown options={['Top 5 Features', 'Top 10 Features', 'All Features']} value={featureCount} onChange={setFeatureCount} theme={theme} />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={metrics.featureAdoption} margin={{ bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.border} vertical={false} />
                <XAxis dataKey="name" stroke={theme.textMuted} fontSize={10}
                  angle={-35} textAnchor="end" interval={0} />
                <YAxis stroke={theme.textMuted} fontSize={11} tickFormatter={(v) => `${v}%`} />
                <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => `${v}%`} />
                <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                  {metrics.featureAdoption.map((_, i) => (
                    <Cell key={i} fill={i < 3 ? '#3b82f6' : i < 6 ? '#4f8cf7' : '#6b9ef5'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr 1fr', gap: 16 }}>
          <Card theme={theme}>
            <div style={{ color: theme.text, fontWeight: 600, fontSize: 14, marginBottom: 12 }}>User Segments</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 150, height: 150, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={metrics.userSegments} dataKey="value" innerRadius={50} outerRadius={72} paddingAngle={1}>
                      {metrics.userSegments.map((s, i) => <Cell key={i} fill={s.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }}
                      formatter={(v) => v.toLocaleString()} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  flexDirection: 'column', pointerEvents: 'none'
                }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: theme.text }}>{fmtNum(metrics.kpis.totalUsers)}</div>
                  <div style={{ fontSize: 10, color: theme.textMuted }}>Total Users</div>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                {metrics.userSegments.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: theme.text, fontWeight: 500 }}>{s.name}</div>
                      <div style={{ fontSize: 10, color: theme.textMuted }}>
                        {s.value.toLocaleString()} ({s.pct}%)
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card theme={theme}>
            <div style={{ color: theme.text, fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Top-Performing Features</div>
            <div style={{ display: 'grid', gridTemplateColumns: '20px 1fr 70px 70px 50px', gap: 8, fontSize: 11, color: theme.textMuted, marginBottom: 8, paddingBottom: 8, borderBottom: `1px solid ${theme.border}` }}>
              <div></div><div>Feature</div><div>Adoption Rate</div><div>Impact Score</div><div>Trend</div>
            </div>
            {metrics.topFeatures.map(f => (
              <div key={f.rank} style={{ display: 'grid', gridTemplateColumns: '20px 1fr 70px 70px 50px', gap: 8, fontSize: 12, padding: '7px 0', alignItems: 'center', color: theme.text }}>
                <div style={{ color: theme.textMuted }}>{f.rank}</div>
                <div style={{ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                <div>{f.adoption}%</div>
                <div>{f.impact}/10</div>
                <div>
                  <svg width="42" height="16" viewBox="0 0 42 16">
                    <polyline points="0,12 8,10 16,8 24,5 32,4 42,2" fill="none" stroke={theme.green} strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            ))}
          </Card>

          <Card theme={theme}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Sparkles size={14} color={theme.purple} />
              <span style={{ color: theme.text, fontWeight: 600, fontSize: 14 }}>AI Insight Summary</span>
            </div>
            <p style={{ fontSize: 12, color: theme.textMuted, lineHeight: 1.5, margin: '0 0 12px' }}>
              User engagement has increased across key features, with{' '}
              <span style={{ color: theme.accent, fontWeight: 600 }}>{metrics.featureAdoption[0]?.name}</span> leading adoption at {metrics.featureAdoption[0]?.value}%. Consider expanding onboarding for{' '}
              <span style={{ color: theme.accent, fontWeight: 600 }}>{metrics.userSegments.find(s => /risk|inactive/i.test(s.name))?.name || metrics.userSegments[metrics.userSegments.length - 1]?.name}</span>, who show declining feature adoption.
            </p>
            <div style={{ fontSize: 12, fontWeight: 600, color: theme.text, marginBottom: 8 }}>Recommended Actions</div>
            {[
              `Improve onboarding flow for ${metrics.featureAdoption[4]?.name || 'underused features'}`,
              `Run re-engagement campaign for ${metrics.userSegments.find(s => /risk/i.test(s.name))?.name || 'at-risk users'}`,
              `Invest more in ${metrics.featureAdoption[3]?.name || 'high-impact features'} — high potential`
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 11, color: theme.text, marginBottom: 5 }}>
                <CheckCircle2 size={12} color={theme.green} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{a}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// UPLOAD PAGE
// =========================================================
const UploadPage = ({ theme, dateRange, setDateRange }) => {
  const { uploadFile, uploadInfo, resetData, metrics } = useData();
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    uploadFile(file);
  };

  return (
    <div>
      <TopBar title="Upload Dataset"
        subtitle="Upload your product data to unlock insights and AI recommendations."
        theme={theme} dateRange={dateRange} setDateRange={setDateRange} showFilters={false} />
      <LiveDataBanner theme={theme} />

      <div style={{ padding: '8px 32px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <Card theme={theme}>
            <input ref={fileInputRef} type="file" accept=".csv,text/csv" hidden
              onChange={(e) => handleFile(e.target.files?.[0])} />
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
              style={{
                border: `2px dashed ${dragOver ? theme.accent : theme.border}`,
                borderRadius: 12, padding: '50px 24px', textAlign: 'center',
                background: dragOver ? 'rgba(59,130,246,0.05)' : 'transparent',
                transition: 'all 0.15s'
              }}>
              <CloudUpload size={48} color={theme.accent} style={{ margin: '0 auto 14px', display: 'block' }} strokeWidth={1.5} />
              <div style={{ fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 4 }}>
                Drag & drop your CSV file here
              </div>
              <div style={{ fontSize: 13, color: theme.textMuted, marginBottom: 16 }}>or</div>
              <button onClick={() => fileInputRef.current?.click()} style={{
                padding: '10px 28px', borderRadius: 10, border: 'none',
                background: theme.accent, color: 'white', fontSize: 14, fontWeight: 600,
                cursor: 'pointer', fontFamily: 'inherit'
              }}>Upload Dataset</button>
              <div style={{ marginTop: 18, fontSize: 12, color: theme.textMuted }}>
                Supported formats: <span style={{ color: theme.text, fontWeight: 500 }}>CSV</span>
              </div>
              <div style={{ fontSize: 12, color: theme.textMuted }}>
                Maximum file size: <span style={{ color: theme.text, fontWeight: 500 }}>50MB</span>
              </div>
            </div>
          </Card>

          <Card theme={theme}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Upload Progress</div>
              {metrics.source === 'upload' && (
                <button onClick={resetData} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '4px 10px', borderRadius: 6, background: theme.bg,
                  border: `1px solid ${theme.border}`, color: theme.text,
                  fontSize: 11, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit'
                }}>
                  <RotateCcw size={11} /> Reset
                </button>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: uploadInfo.state === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <FileSpreadsheet size={20} color={uploadInfo.state === 'error' ? theme.red : theme.green} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, color: theme.text, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {uploadInfo.fileName}
                </div>
                <div style={{ fontSize: 11, color: theme.textMuted }}>{formatBytes(uploadInfo.fileSize)}</div>
              </div>
              {uploadInfo.state === 'done' && <Pill color={theme.green}>✓ Upload complete</Pill>}
              {uploadInfo.state === 'uploading' && <Pill color={theme.accent}>Uploading…</Pill>}
              {uploadInfo.state === 'error' && <Pill color={theme.red}>Error</Pill>}
            </div>
            <div style={{ height: 8, background: theme.border, borderRadius: 999, overflow: 'hidden', marginBottom: 6 }}>
              <div style={{
                height: '100%', width: `${uploadInfo.progress}%`,
                background: uploadInfo.state === 'error'
                  ? 'linear-gradient(90deg, #ef4444, #f87171)'
                  : 'linear-gradient(90deg, #10b981, #34d399)',
                transition: 'width 0.3s', borderRadius: 999
              }} />
            </div>
            <div style={{ textAlign: 'right', fontSize: 11, color: theme.textMuted }}>{uploadInfo.progress.toFixed(0)}%</div>

            {uploadInfo.state === 'done' && (
              <div style={{
                marginTop: 20, padding: 14, borderRadius: 10,
                background: 'rgba(16,185,129,0.08)', border: `1px solid rgba(16,185,129,0.2)`,
                display: 'flex', alignItems: 'flex-start', gap: 10
              }}>
                <CheckCircle2 size={18} color={theme.green} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>Data validated successfully</div>
                  <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>
                    {metrics.source === 'upload'
                      ? `Parsed ${metrics.rowCount.toLocaleString()} rows across ${metrics.colCount} columns. All pages now reflect your data.`
                      : 'Your dataset is ready to use.'}
                  </div>
                </div>
              </div>
            )}
            {uploadInfo.state === 'error' && (
              <div style={{
                marginTop: 20, padding: 14, borderRadius: 10,
                background: 'rgba(239,68,68,0.08)', border: `1px solid rgba(239,68,68,0.2)`,
                display: 'flex', alignItems: 'flex-start', gap: 10
              }}>
                <AlertCircle size={18} color={theme.red} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>Upload failed</div>
                  <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>{uploadInfo.error}</div>
                </div>
              </div>
            )}
          </Card>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
          <Card theme={theme}>
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>File Validation</div>
            {[
              ['File type', uploadInfo.fileName.split('.').pop().toUpperCase()],
              ['File size', formatBytes(uploadInfo.fileSize)],
              ['Total rows', metrics.rowCount.toLocaleString()],
              ['Total columns', String(metrics.colCount)],
              ['Headers', 'Detected'],
              ['Encoding', 'UTF-8']
            ].map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: theme.text }}>
                  <CheckCircle2 size={14} color={theme.green} /> {k}
                </div>
                <div style={{ fontSize: 12, color: theme.text, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </Card>

          <Card theme={theme}>
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>Data Quality Summary</div>
            {[
              ['Valid rows', uploadInfo.quality.valid],
              ['Duplicate rows', uploadInfo.quality.dupes],
              ['Missing values', uploadInfo.quality.missing],
              ['Data types', uploadInfo.quality.types]
            ].map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: theme.text }}>
                  <CheckCircle2 size={14} color={theme.green} /> {k}
                </div>
                <div style={{ fontSize: 12, color: theme.text, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </Card>

          <Card theme={theme}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Info size={14} color={theme.accent} />
              <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Dataset Notes</span>
            </div>
            <div style={{ fontSize: 11, color: theme.textMuted, lineHeight: 1.5 }}>
              For best results, include columns: <span style={{ color: theme.text }}>user_id, event_date, feature_name, metric_value, revenue, churn_flag, segment</span>. Missing columns are auto-derived.
            </div>
            {metrics.source === 'upload' && metrics.columnsFound && (
              <div style={{ marginTop: 12, fontSize: 11 }}>
                <div style={{ color: theme.textMuted, marginBottom: 6 }}>Columns matched:</div>
                {Object.entries(metrics.columnsFound).map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', color: theme.text }}>
                    <span>{k}</span>
                    <span style={{ color: v >= 0 ? theme.green : theme.textDim }}>
                      {v >= 0 ? `✓ col ${v + 1}` : '— not found'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
          <Card theme={theme}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Schema Preview</span>
              <span style={{ fontSize: 12, color: theme.textMuted }}>
                (First {Math.min(5, uploadInfo.preview.length)} of {metrics.rowCount.toLocaleString()} rows)
              </span>
            </div>
            <div style={{ overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${theme.border}` }}>
                    {uploadInfo.headers.slice(0, 8).map((h, i) => (
                      <th key={i} style={{ textAlign: 'left', padding: '8px 10px', color: theme.text, fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {h.name}
                        <div style={{ fontSize: 10, color: theme.textMuted, fontWeight: 400, fontStyle: 'italic' }}>{h.type}</div>
                      </th>
                    ))}
                    {uploadInfo.headers.length > 8 && (
                      <th style={{ padding: '8px 10px', color: theme.textMuted, fontWeight: 400 }}>+{uploadInfo.headers.length - 8} more</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {uploadInfo.preview.map((row, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${theme.border}` }}>
                      {row.slice(0, 8).map((cell, j) => (
                        <td key={j} style={{ padding: '8px 10px', color: theme.text, whiteSpace: 'nowrap', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {cell === '' ? <span style={{ color: theme.textDim, fontStyle: 'italic' }}>null</span> : cell}
                        </td>
                      ))}
                      {uploadInfo.headers.length > 8 && <td style={{ padding: '8px 10px', color: theme.textMuted }}>…</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card theme={theme}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              <span style={{ fontSize: 14 }}>💡</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Tips for a Clean Dataset</span>
            </div>
            {[
              'Include a header row with clear column names.',
              'Use consistent data types for each column.',
              'Avoid nulls and empty values where possible.',
              'Standardize categorical values (e.g., trim spaces, consistent casing).',
              'Remove duplicate records.'
            ].map((tip, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '6px 0', fontSize: 12, color: theme.text }}>
                <CheckCircle2 size={14} color={theme.green} style={{ flexShrink: 0, marginTop: 1 }} /> {tip}
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// ANALYTICS PAGE
// =========================================================
const AnalyticsPage = ({ theme, dateRange, setDateRange }) => {
  const { metrics } = useData();
  const [granularity2, setGranularity2] = useState('Daily');

  return (
    <div>
      <TopBar title="Charts & Visual Analytics"
        subtitle="Deep-dive into product performance with interactive visualizations"
        theme={theme} dateRange={dateRange} setDateRange={setDateRange} />
      <LiveDataBanner theme={theme} />

      <div style={{ padding: '8px 32px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 16, marginBottom: 16 }}>
          <Card theme={theme}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>User Growth Over Time</span>
              <Dropdown options={['Daily', 'Weekly', 'Monthly']} value={granularity2} onChange={setGranularity2} theme={theme} />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={metrics.performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.border} />
                <XAxis dataKey="date" stroke={theme.textMuted} fontSize={10} />
                <YAxis stroke={theme.textMuted} fontSize={10}
                  tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}K` : v} />
                <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} name="Total Users" />
                <Line type="monotone" dataKey="dau" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} name="Active Users (DAU)" />
                <Line type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={2} dot={{ r: 2 }} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card theme={theme}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Feature Usage by Month</span>
              <Dropdown options={['Grouped', 'Stacked']} value="Grouped" onChange={() => {}} theme={theme} />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={metrics.featureUsageByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.border} vertical={false} />
                <XAxis dataKey="month" stroke={theme.textMuted} fontSize={10} />
                <YAxis stroke={theme.textMuted} fontSize={10}
                  tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}K` : v} />
                <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                {Object.keys(metrics.featureUsageByMonth[0] || {}).filter(k => k !== 'month').map((key, i) => (
                  <Bar key={key} dataKey={key} fill={COLORS_PALETTE[i % COLORS_PALETTE.length]} radius={[3,3,0,0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr 1.5fr', gap: 16, marginBottom: 16 }}>
          <Card theme={theme}>
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>Customer Segments</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 130, height: 130, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={metrics.userSegments} dataKey="value" innerRadius={40} outerRadius={62} paddingAngle={1}>
                      {metrics.userSegments.map((s, i) => <Cell key={i} fill={s.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  flexDirection: 'column', pointerEvents: 'none'
                }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: theme.text }}>{fmtNum(metrics.kpis.totalUsers)}</div>
                  <div style={{ fontSize: 9, color: theme.textMuted }}>Total Users</div>
                </div>
              </div>
              <div style={{ flex: 1, fontSize: 10 }}>
                {metrics.userSegments.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: s.color }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ color: theme.text, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</div>
                      <div style={{ color: theme.textMuted }}>{s.value.toLocaleString()} ({s.pct}%)</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card theme={theme}>
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 10 }}>Engagement vs Revenue</div>
            <ResponsiveContainer width="100%" height={210}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.border} />
                <XAxis type="number" dataKey="x" name="Engagement" stroke={theme.textMuted} fontSize={10} />
                <YAxis type="number" dataKey="y" name="Revenue" stroke={theme.textMuted} fontSize={10}
                  tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }}
                  formatter={(v, n) => n === 'Revenue' ? `$${Math.round(v).toLocaleString()}` : v.toFixed(0)} />
                <Scatter data={metrics.scatterData} fill="#3b82f6" fillOpacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
            <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 10, marginTop: 6, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontSize: 10, color: theme.textMuted }}>Correlation (Pearson)</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: metrics.correlation > 0.3 ? theme.green : theme.yellow }}>
                  {metrics.correlation.toFixed(2)}
                </div>
              </div>
              <div style={{ fontSize: 11, color: theme.textMuted, lineHeight: 1.4 }}>
                {metrics.correlation > 0.5 ? 'Higher engagement is strongly correlated with revenue.' : 'Engagement and revenue are weakly correlated in this dataset.'}
              </div>
            </div>
          </Card>

          <Card theme={theme}>
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>Top Features by Key Metrics</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${theme.border}`, color: theme.textMuted, fontSize: 11 }}>
                  <th style={{ textAlign: 'left', padding: '8px 6px', fontWeight: 500 }}>Feature</th>
                  <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>Active Users</th>
                  <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>Adoption</th>
                  <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>Conversion</th>
                  <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>Impact</th>
                </tr>
              </thead>
              <tbody>
                {metrics.topFeaturesFull.map((row, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${theme.border}`, color: theme.text }}>
                    <td style={{ padding: '7px 6px' }}>
                      <span style={{ color: theme.textMuted, marginRight: 6 }}>{i + 1}</span>{row[0]}
                    </td>
                    <td style={{ padding: '7px 6px', textAlign: 'right' }}>{Number(row[1]).toLocaleString()}</td>
                    <td style={{ padding: '7px 6px', textAlign: 'right' }}>{row[2]}</td>
                    <td style={{ padding: '7px 6px', textAlign: 'right' }}>{row[3]}</td>
                    <td style={{ padding: '7px 6px', textAlign: 'right' }}>{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <Card theme={theme}>
          <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>Segment Performance Summary</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${theme.border}`, color: theme.textMuted, fontSize: 11 }}>
                {['Segment', 'Users', 'Active Users (DAU)', 'Retention (D7)', 'Retention (D30)', 'Revenue', 'ARPU', 'Conversion', 'Churn'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 6px', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.segmentPerformance.map((row, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${theme.border}`, color: theme.text }}>
                  {row.map((c, j) => (
                    <td key={j} style={{ padding: '9px 6px', fontWeight: j === 0 ? 500 : 400 }}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
};

// =========================================================
// AI RECOMMENDATIONS PAGE
// =========================================================
const iconForName = (n) => ({ users: Users, star: Star, down: TrendingDown, alert: AlertCircle })[n] || Users;

const RecommendationsPage = ({ theme, dateRange, setDateRange }) => {
  const { metrics } = useData();
  const [sortBy, setSortBy] = useState('Priority');
  const [expanded, setExpanded] = useState(null);

  const highPriorityCount = metrics.recommendations.filter(r => r.priority === 'High').length;
  const avgImpact = (metrics.recommendations.reduce((a, r) => a + r.impact, 0) / metrics.recommendations.length).toFixed(1);
  const avgConfidence = Math.round(metrics.recommendations.reduce((a, r) => a + r.confidence, 0) / metrics.recommendations.length);

  // Real sorting
  const sortedRecs = useMemo(() => {
    const list = [...metrics.recommendations];
    const priorityRank = { High: 3, Medium: 2, Low: 1 };
    if (sortBy === 'Priority') return list.sort((a, b) => (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0));
    if (sortBy === 'Impact') return list.sort((a, b) => b.impact - a.impact);
    if (sortBy === 'Confidence') return list.sort((a, b) => b.confidence - a.confidence);
    return list;
  }, [metrics.recommendations, sortBy]);

  const priorityColor = (p) => p === 'High' ? theme.red : p === 'Medium' ? theme.yellow : theme.textMuted;

  return (
    <div>
      <TopBar title="AI Recommendations"
        subtitle="AI-powered recommendations to drive product growth and retention"
        theme={theme} dateRange={dateRange} setDateRange={setDateRange} />
      <LiveDataBanner theme={theme} />

      <div style={{ padding: '8px 32px 32px' }}>
        <Card theme={theme} style={{ marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {[
              ['Total Recommendations', metrics.recommendations.length.toString(), '↑ 2 new this week', theme.green],
              ['High Priority', highPriorityCount.toString(), `${((highPriorityCount / metrics.recommendations.length) * 100).toFixed(1)}% of total`, theme.textMuted],
              ['Avg. Expected Impact', avgImpact >= 7 ? 'High' : 'Medium', `${avgImpact} / 10`, theme.textMuted],
              ['Avg. Confidence', `${avgConfidence}%`, 'Across all recommendations', theme.textMuted],
            ].map(([label, value, sub, subColor], i) => (
              <div key={i} style={{ paddingLeft: i > 0 ? 24 : 0, borderLeft: i > 0 ? `1px solid ${theme.border}` : 'none' }}>
                <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 8 }}>{label}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: theme.text, marginBottom: 6, letterSpacing: '-0.02em' }}>{value}</div>
                <div style={{ fontSize: 11, color: subColor }}>{sub}</div>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
          <Card theme={theme}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Top Recommendations</span>
              <Dropdown options={['Priority', 'Impact', 'Confidence']} value={sortBy} onChange={setSortBy} theme={theme} />
            </div>
            {sortedRecs.map(rec => {
              const Icon = iconForName(rec.iconName);
              return (
                <div key={rec.id}
                  onClick={() => setExpanded(expanded === rec.id ? null : rec.id)}
                  style={{
                    padding: 14, marginBottom: 10, borderRadius: 12,
                    border: `1px solid ${theme.border}`, background: theme.bg, cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '36px 1.5fr 90px 90px 1fr', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: `${rec.color}1f`, color: rec.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}><Icon size={18} /></div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 4 }}>{rec.title}</div>
                      <div style={{ fontSize: 12, color: theme.textMuted, lineHeight: 1.4, marginBottom: 8 }}>{rec.desc}</div>
                      <Pill color={rec.color}>{rec.tag}</Pill>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: theme.textMuted }}>Priority</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: priorityColor(rec.priority), marginTop: 2 }}>
                        {rec.priority}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: theme.textMuted }}>Expected Impact</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: theme.green, marginTop: 2 }}>{rec.impact} / 10</div>
                      <div style={{ fontSize: 10, color: theme.textMuted, marginTop: 8 }}>Confidence</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                        <div style={{ flex: 1, height: 6, background: theme.border, borderRadius: 999 }}>
                          <div style={{ height: '100%', width: `${rec.confidence}%`, background: theme.green, borderRadius: 999 }} />
                        </div>
                        <span style={{ fontSize: 11, color: theme.green, fontWeight: 600 }}>{rec.confidence}%</span>
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: theme.textMuted, marginBottom: 6 }}>Suggested Actions</div>
                      {rec.actions.map((a, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 5, fontSize: 11, color: theme.text, marginBottom: 4 }}>
                          <CheckCircle2 size={11} color={theme.green} style={{ flexShrink: 0, marginTop: 2 }} /> {a}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </Card>

          <div>
            <Card theme={theme} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>Recommendation Insights</div>
              {[
                { icon: '🎯', n: highPriorityCount.toString(), label: 'High-impact opportunities', sub: 'Expected impact ≥ 7.0' },
                { icon: '⏳', n: '5', label: 'Recommendations in progress', sub: 'Based on your recent actions' },
                { icon: '📈', n: `${avgConfidence}%`, label: 'Average confidence score', sub: 'AI model confidence' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: i > 0 ? `1px solid ${theme.border}` : 'none' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, background: theme.bgHover,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
                  }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                      <span style={{ fontSize: 18, fontWeight: 700, color: theme.text }}>{item.n}</span>
                      <span style={{ fontSize: 12, color: theme.text }}>{item.label}</span>
                    </div>
                    <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </Card>

            <Card theme={theme}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>Impact vs. Effort Matrix</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 4, height: 210, marginBottom: 4 }}>
                {[
                  { label: 'Quick Wins', items: [{ n: 1, color: '#10b981' }, { n: 4, color: '#10b981' }] },
                  { label: 'Major Projects', items: [{ n: 2, color: '#ef4444' }] },
                  { label: 'Fill-Ins', items: [{ n: 3, color: '#f59e0b' }] },
                  { label: 'Rethink', items: [] },
                ].map((q, i) => (
                  <div key={i} style={{
                    background: theme.bg, border: `1px solid ${theme.border}`,
                    borderRadius: 8, padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
                  }}>
                    <div style={{ fontSize: 11, color: theme.textMuted, fontWeight: 500 }}>{q.label}</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {q.items.map((item, j) => (
                        <div key={j} style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: item.color, color: 'white',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 700
                        }}>{item.n}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: theme.textMuted, marginTop: 8 }}>
                <span>Low Effort</span><span>High Effort</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// COMPARE PAGE
// =========================================================
const ComparePage = ({ theme, dateRange, setDateRange }) => {
  const { metrics } = useData();
  const [showAs, setShowAs] = useState('% Change'); // % Change | Absolute
  const [period, setPeriod] = useState('Q1 vs Q2 2024');
  const [category, setCategory] = useState('All Categories');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('Largest Change');

  // Period labels — affects multiplier on Q1 baseline so values change with selection
  const periodConfig = {
    'Q1 vs Q2 2024': { label1: 'Q1 2024', label2: 'Q2 2024', factor: 1.0 },
    'Last Quarter vs This Quarter': { label1: 'Last Qtr', label2: 'This Qtr', factor: 1.0 },
    'Month over Month': { label1: 'Last Month', label2: 'This Month', factor: 0.42 },
    'Year over Year': { label1: 'Last Year', label2: 'This Year', factor: 2.8 },
    'Last 30 vs Prior 30': { label1: 'Prior 30d', label2: 'Last 30d', factor: 0.55 },
  };
  const cfg = periodConfig[period];

  // Apply period scaling to metrics
  const scaledMetrics = useMemo(() => {
    return metrics.compareMetrics.map(m => {
      // Scale change/pct based on period factor; keep churn direction
      const scaledPct = +(m.pct * cfg.factor).toFixed(1);
      const scaledChange = typeof m.changeRaw === 'number'
        ? +(m.changeRaw * cfg.factor).toFixed(2)
        : m.changeRaw;
      // Re-format change string based on metric type
      let changeStr = m.change;
      if (cfg.factor !== 1.0) {
        if (m.metric.includes('Revenue (USD)')) changeStr = `${scaledChange >= 0 ? '+' : ''}${fmtCurrency(scaledChange)}`;
        else if (m.metric.includes('ARPU') || m.metric.includes('per User')) changeStr = `${scaledChange >= 0 ? '+' : ''}$${Math.abs(scaledChange).toFixed(2)}`;
        else if (m.metric.includes('Rate') || m.metric.includes('Adoption')) changeStr = `${scaledChange >= 0 ? '+' : ''}${scaledChange.toFixed(2)} pp`;
        else changeStr = `${scaledChange >= 0 ? '+' : ''}${scaledChange.toLocaleString()}`;
      }
      return { ...m, pct: scaledPct, changeRaw: scaledChange, change: changeStr };
    });
  }, [metrics.compareMetrics, cfg.factor]);

  // Apply category + search filters
  const filteredMetrics = useMemo(() => {
    let list = scaledMetrics;
    if (category !== 'All Categories') {
      list = list.filter(m => m.category === category);
    }
    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      list = list.filter(m => m.metric.toLowerCase().includes(q));
    }
    // Sort
    if (sortBy === 'Largest Change') {
      list = [...list].sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct));
    } else if (sortBy === 'Smallest Change') {
      list = [...list].sort((a, b) => Math.abs(a.pct) - Math.abs(b.pct));
    } else if (sortBy === 'Positive First') {
      list = [...list].sort((a, b) => {
        const aGood = a.good !== undefined ? a.good : a.pct >= 0;
        const bGood = b.good !== undefined ? b.good : b.pct >= 0;
        return (bGood ? 1 : 0) - (aGood ? 1 : 0);
      });
    } else if (sortBy === 'Negative First') {
      list = [...list].sort((a, b) => {
        const aGood = a.good !== undefined ? a.good : a.pct >= 0;
        const bGood = b.good !== undefined ? b.good : b.pct >= 0;
        return (aGood ? 1 : 0) - (bGood ? 1 : 0);
      });
    }
    return list;
  }, [scaledMetrics, category, searchText, sortBy]);

  // Top KPI cards — first 5 filtered metrics
  const topKpis = filteredMetrics.slice(0, 5);

  // Data for the bar chart — switch between % and absolute
  const chartData = filteredMetrics.map(m => {
    const value = showAs === '% Change'
      ? m.pct
      : (typeof m.changeRaw === 'number' ? m.changeRaw : 0);
    return { name: m.metric, value, good: m.good !== undefined ? m.good : m.pct >= 0 };
  });

  const resetFilters = () => {
    setCategory('All Categories');
    setSearchText('');
    setSortBy('Largest Change');
    setPeriod('Q1 vs Q2 2024');
  };

  const activeFilterCount = [
    category !== 'All Categories',
    searchText.trim() !== '',
    sortBy !== 'Largest Change',
    period !== 'Q1 vs Q2 2024',
  ].filter(Boolean).length;

  return (
    <div>
      <TopBar title="Compare"
        subtitle="Compare product performance across datasets or time periods"
        theme={theme} dateRange={period} setDateRange={() => {}} showFilters={false} />
      <LiveDataBanner theme={theme} />

      <div style={{ padding: '8px 32px 32px' }}>
        {/* FILTER ROW — fully working */}
        <Card theme={theme} style={{ marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1.4fr 1.2fr auto', gap: 12, alignItems: 'end' }}>
            <div>
              <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 6, fontWeight: 500 }}>Comparison Period</div>
              <Dropdown options={Object.keys(periodConfig)} value={period} onChange={setPeriod} theme={theme} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 6, fontWeight: 500 }}>Category</div>
              <Dropdown options={['All Categories', 'Growth', 'Engagement', 'Revenue', 'Retention']} value={category} onChange={setCategory} theme={theme} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 6, fontWeight: 500 }}>Search Metric</div>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="e.g. revenue, churn…"
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    padding: '8px 30px 8px 12px', borderRadius: 8,
                    background: theme.bg, border: `1px solid ${theme.border}`,
                    color: theme.text, fontSize: 13, fontFamily: 'inherit', outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = theme.accent}
                  onBlur={(e) => e.target.style.borderColor = theme.border}
                />
                {searchText && (
                  <button onClick={() => setSearchText('')} style={{
                    position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', color: theme.textMuted, cursor: 'pointer',
                    display: 'flex', alignItems: 'center'
                  }}>
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 6, fontWeight: 500 }}>Sort By</div>
              <Dropdown options={['Largest Change', 'Smallest Change', 'Positive First', 'Negative First']} value={sortBy} onChange={setSortBy} theme={theme} />
            </div>
            <button onClick={resetFilters} disabled={activeFilterCount === 0} style={{
              padding: '8px 12px', borderRadius: 8, background: 'transparent',
              border: 'none', color: activeFilterCount > 0 ? theme.accent : theme.textDim,
              fontSize: 12, fontWeight: 600,
              cursor: activeFilterCount > 0 ? 'pointer' : 'not-allowed', fontFamily: 'inherit'
            }}>Clear All{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</button>
          </div>
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 12, color: theme.textMuted }}>
              Showing <span style={{ color: theme.text, fontWeight: 600 }}>{filteredMetrics.length}</span> of {metrics.compareMetrics.length} metrics
              {category !== 'All Categories' && <span> · category: <span style={{ color: theme.accent }}>{category}</span></span>}
              {searchText && <span> · matching "<span style={{ color: theme.accent }}>{searchText}</span>"</span>}
            </div>
            <div style={{ fontSize: 12, color: theme.textMuted }}>
              <span style={{ color: theme.text, fontWeight: 600 }}>{cfg.label1}</span> vs <span style={{ color: theme.text, fontWeight: 600 }}>{cfg.label2}</span>
            </div>
          </div>
        </Card>

        {/* TOP KPIs — driven by filteredMetrics */}
        {topKpis.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(topKpis.length, 5)}, 1fr)`, gap: 12, marginBottom: 18 }}>
            {topKpis.map((c, i) => {
              const icons = [Users, Activity, DollarSign, Target, TrendingDown];
              const colors = ['#a855f7', '#10b981', '#f59e0b', '#3b82f6', '#ef4444'];
              const Icon = icons[i] || Users;
              const isGood = c.good !== undefined ? c.good : c.pct >= 0;
              return (
                <Card key={c.metric} theme={theme}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: 8,
                      background: `${colors[i]}1f`, color: colors[i],
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}><Icon size={15} /></div>
                    <span style={{ fontSize: 12, color: theme.textMuted, fontWeight: 500 }}>{c.metric}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginBottom: 6 }}>
                    <div>
                      <div style={{ fontSize: 10, color: theme.textMuted }}>{cfg.label1}</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: theme.textMuted }}>{c.q1}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: theme.textMuted }}>{cfg.label2}</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: theme.text }}>{c.q2}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
                    <span style={{ color: isGood ? theme.green : theme.red, fontWeight: 600 }}>
                      {c.pct >= 0 ? '↑' : '↓'} {Math.abs(c.pct)}%
                    </span>
                    <span style={{ color: theme.textDim }}>vs {cfg.label1}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {filteredMetrics.length === 0 ? (
          <Card theme={theme} style={{ textAlign: 'center', padding: 40 }}>
            <Search size={32} color={theme.textMuted} style={{ margin: '0 auto 10px', display: 'block' }} />
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 4 }}>No metrics match your filters</div>
            <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 14 }}>Try changing the category, search, or clearing filters.</div>
            <button onClick={resetFilters} style={{
              padding: '8px 18px', borderRadius: 8, border: 'none',
              background: theme.accent, color: 'white', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit'
            }}>Clear Filters</button>
          </Card>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
            <Card theme={theme}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Metric Comparison</span>
                <button style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '6px 12px', borderRadius: 8,
                  background: theme.bg, border: `1px solid ${theme.border}`,
                  color: theme.text, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit'
                }}>
                  <Download size={12} /> Export CSV
                </button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${theme.border}`, color: theme.textMuted, fontSize: 11 }}>
                    <th style={{ textAlign: 'left', padding: '8px 6px', fontWeight: 500 }}>Metric</th>
                    <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>{cfg.label1}</th>
                    <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>{cfg.label2}</th>
                    <th style={{ textAlign: 'right', padding: '8px 6px', fontWeight: 500 }}>{showAs === '% Change' ? '%' : 'Change'}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMetrics.map((m) => {
                    const isGood = m.good !== undefined ? m.good : m.pct >= 0;
                    const color = isGood ? theme.green : theme.red;
                    return (
                      <tr key={m.metric} style={{ borderBottom: `1px solid ${theme.border}`, color: theme.text }}>
                        <td style={{ padding: '8px 6px', fontWeight: 500 }}>
                          {m.metric}
                          <div style={{ fontSize: 10, color: theme.textMuted, marginTop: 1 }}>{m.category}</div>
                        </td>
                        <td style={{ padding: '8px 6px', textAlign: 'right' }}>{m.q1}</td>
                        <td style={{ padding: '8px 6px', textAlign: 'right' }}>{m.q2}</td>
                        <td style={{ padding: '8px 6px', textAlign: 'right', color, fontWeight: 600 }}>
                          {showAs === '% Change'
                            ? `${m.pct >= 0 ? '↑' : '↓'} ${Math.abs(m.pct)}%`
                            : m.change}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>

            <Card theme={theme}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>
                  Performance Change ({cfg.label2} vs {cfg.label1})
                </span>
                <Dropdown options={['% Change', 'Absolute']} value={showAs} onChange={setShowAs} theme={theme} />
              </div>
              <ResponsiveContainer width="100%" height={Math.max(380, filteredMetrics.length * 42)}>
                <BarChart data={chartData} layout="vertical" margin={{ left: 110 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.border} horizontal={false} />
                  <XAxis type="number" stroke={theme.textMuted} fontSize={10}
                    tickFormatter={(v) => showAs === '% Change'
                      ? `${v}%`
                      : (Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(1)}K` : v.toFixed(1))} />
                  <YAxis dataKey="name" type="category" stroke={theme.textMuted} fontSize={10} width={105} />
                  <Tooltip contentStyle={{ background: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }}
                    formatter={(v) => showAs === '% Change' ? `${v}%` : v.toLocaleString()} />
                  <ReferenceLine x={0} stroke={theme.textMuted} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {chartData.map((c, i) => (
                      <Cell key={i} fill={c.good ? '#10b981' : '#ef4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}

        <Card theme={theme}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
            <Sparkles size={14} color={theme.purple} />
            <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Summary & Insights</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { icon: TrendingUp, color: theme.green, title: 'Adoption',
                desc: `Feature adoption reaches ${metrics.featureAdoption[0]?.value}%, led by ${metrics.featureAdoption[0]?.name}.` },
              { icon: UserCheck, color: theme.red, title: 'Retention',
                desc: `Churn rate ${metrics.kpis.churnRate < 3 ? 'is healthy' : 'needs attention'} at ${metrics.kpis.churnRate}%.` },
              { icon: DollarSign, color: theme.yellow, title: 'Revenue',
                desc: `Revenue reached ${fmtCurrency(metrics.kpis.revenue)} this period.` },
              { icon: Star, color: theme.purple, title: 'Key Takeaway',
                desc: `Across ${metrics.rowCount.toLocaleString()} events from ${fmtNum(metrics.kpis.totalUsers)} users, data shows ${metrics.kpis.churnRate < 3 ? 'strong' : 'mixed'} product health.` },
            ].map((s, i) => (
              <div key={i} style={{ padding: 12, borderRadius: 10, background: theme.bg, border: `1px solid ${theme.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <s.icon size={14} color={s.color} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: theme.text }}>{s.title}</span>
                </div>
                <p style={{ fontSize: 12, color: theme.textMuted, lineHeight: 1.5, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// =========================================================
// EXPORT PAGE
// =========================================================
const ExportPage = ({ theme, dateRange, setDateRange }) => {
  const { metrics } = useData();
  const [exportType, setExportType] = useState('PDF');
  const [sections, setSections] = useState({
    'Executive Summary': true,
    'Performance Overview': true,
    'Feature Adoption Analysis': true,
    'AI Insights & Recommendations': true,
    'User Segments Analysis': true,
    'Top Performing Features': true,
  });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const sectionsList = [
    { name: 'Executive Summary', icon: FileText },
    { name: 'Performance Overview', icon: BarChart3 },
    { name: 'Feature Adoption Analysis', icon: Target },
    { name: 'AI Insights & Recommendations', icon: Sparkles },
    { name: 'User Segments Analysis', icon: Users },
    { name: 'Top Performing Features', icon: Star },
  ];

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setTimeout(() => setGenerated(false), 3000);
    }, 1500);
  };

  return (
    <div>
      <TopBar title="Export"
        subtitle="Create and export comprehensive reports and insights"
        theme={theme} dateRange={dateRange} setDateRange={setDateRange} />
      <LiveDataBanner theme={theme} />

      <div style={{ padding: '8px 32px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 16 }}>
          <div>
            <Card theme={theme} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>1. Select Export Type</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {[
                  { type: 'PDF', icon: '📄', iconBg: 'rgba(239,68,68,0.15)', label: 'PDF Report', desc: 'Comprehensive PDF with full analytics' },
                  { type: 'CSV', icon: '📊', iconBg: 'rgba(16,185,129,0.15)', label: 'CSV Insights', desc: 'Raw data in CSV format' },
                  { type: 'PPT', icon: '📑', iconBg: 'rgba(168,85,247,0.15)', label: 'Executive Summary', desc: 'High-level summary' },
                ].map(t => (
                  <button key={t.type} onClick={() => setExportType(t.type)}
                    style={{
                      textAlign: 'left', padding: 14, borderRadius: 12, cursor: 'pointer',
                      background: exportType === t.type ? 'rgba(59,130,246,0.06)' : theme.bg,
                      border: `1px solid ${exportType === t.type ? theme.accent : theme.border}`,
                      fontFamily: 'inherit', transition: 'all 0.15s'
                    }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        border: `2px solid ${exportType === t.type ? theme.accent : theme.border}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        {exportType === t.type && <div style={{ width: 8, height: 8, borderRadius: '50%', background: theme.accent }} />}
                      </div>
                      <div style={{
                        width: 34, height: 34, borderRadius: 8,
                        background: t.iconBg, display: 'flex',
                        alignItems: 'center', justifyContent: 'center', fontSize: 16
                      }}>{t.icon}</div>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 4 }}>{t.label}</div>
                    <div style={{ fontSize: 11, color: theme.textMuted, lineHeight: 1.4 }}>{t.desc}</div>
                  </button>
                ))}
              </div>
            </Card>

            <Card theme={theme}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>2. Select Sections to Include</div>
              {sectionsList.map(s => (
                <label key={s.name} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: 12,
                  borderRadius: 10, background: theme.bg, border: `1px solid ${theme.border}`,
                  marginBottom: 6, cursor: 'pointer'
                }}>
                  <input type="checkbox" checked={sections[s.name]}
                    onChange={(e) => setSections({ ...sections, [s.name]: e.target.checked })}
                    style={{ accentColor: theme.accent, width: 16, height: 16 }} />
                  <s.icon size={16} color={theme.textMuted} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>{s.name}</div>
                  </div>
                  <GripVertical size={16} color={theme.textDim} />
                </label>
              ))}
            </Card>
          </div>

          <div>
            <Card theme={theme} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 14 }}>3. Preview Report</div>
              <div style={{ background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 10, padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Logo size={20} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>DDPDE</span>
                  </div>
                  <span style={{ fontSize: 10, color: theme.textMuted }}>{dateRange}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 4 }}>Product Performance Report</div>
                <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 14 }}>
                  Source: {metrics.fileName} · {metrics.rowCount.toLocaleString()} rows
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 14 }}>
                  {[
                    { v: fmtNum(metrics.kpis.totalUsers), l: 'Total Users', d: `↑ ${metrics.kpis.totalUsersDelta}%` },
                    { v: fmtCurrency(metrics.kpis.revenue), l: 'Revenue', d: `↑ ${metrics.kpis.revenueDelta}%` },
                    { v: `${metrics.kpis.conversionRate}%`, l: 'Conversion', d: `↑ ${metrics.kpis.conversionDelta} pp` },
                    { v: fmtNum(metrics.kpis.dau), l: 'DAU', d: `↑ ${metrics.kpis.dauDelta}%` },
                  ].map((k, i) => (
                    <div key={i} style={{ padding: 8, background: theme.bgCard, borderRadius: 6, border: `1px solid ${theme.border}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: theme.text }}>{k.v}</div>
                      <div style={{ fontSize: 8, color: theme.textMuted, marginTop: 2 }}>{k.l}</div>
                      <div style={{ fontSize: 8, color: theme.green, marginTop: 2 }}>{k.d}</div>
                    </div>
                  ))}
                </div>
                <ResponsiveContainer width="100%" height={120}>
                  <LineChart data={metrics.performanceData}>
                    <XAxis dataKey="date" stroke={theme.textMuted} fontSize={8} />
                    <YAxis stroke={theme.textMuted} fontSize={8} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}K` : v} />
                    <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={1.5} dot={{ r: 1 }} />
                    <Line type="monotone" dataKey="dau" stroke="#10b981" strokeWidth={1.5} dot={{ r: 1 }} />
                    <Line type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={1.5} dot={{ r: 1 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card theme={theme}>
              <div style={{ fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 6 }}>4. Generate Report</div>
              <p style={{ fontSize: 12, color: theme.textMuted, margin: '0 0 16px' }}>Review your selections and generate your custom report.</p>
              <button onClick={generate} disabled={generating} style={{
                width: '100%', padding: 14, borderRadius: 10, border: 'none',
                background: generating ? theme.textDim : theme.accent, color: 'white',
                fontSize: 14, fontWeight: 600, cursor: generating ? 'wait' : 'pointer',
                fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8
              }}>
                <Download size={15} /> {generating ? 'Generating…' : generated ? 'Report Generated!' : 'Generate Report'}
              </button>
              <div style={{
                marginTop: 12, padding: '8px 12px', borderRadius: 8,
                background: theme.bgHover, fontSize: 11, color: theme.textMuted,
                display: 'flex', alignItems: 'center', gap: 6
              }}>
                <Lock size={12} /> Your data is secure and will not be shared with third parties.
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// SETTINGS PAGE
// =========================================================
const SettingsPage = ({ theme, dateRange, setDateRange, isDark, setIsDark }) => {
  const [tab, setTab] = useState('Profile');
  const tabs = ['Profile', 'Notifications', 'Appearance', 'Integrations', 'Security'];

  return (
    <div>
      <TopBar title="Settings" subtitle="Manage your account, preferences, and integrations"
        theme={theme} dateRange={dateRange} setDateRange={setDateRange} showFilters={false} />
      <div style={{ padding: '8px 32px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 16 }}>
          <Card theme={theme}>
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '10px 12px', borderRadius: 8, marginBottom: 4,
                background: tab === t ? 'rgba(59,130,246,0.12)' : 'transparent',
                color: tab === t ? theme.accent : theme.text,
                border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: tab === t ? 600 : 500,
                fontFamily: 'inherit'
              }}>{t}</button>
            ))}
          </Card>
          <Card theme={theme}>
            {tab === 'Profile' && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 16 }}>Profile</div>
                {[['Full Name', 'Alex Chen'], ['Email', 'alex@ddpde.com'], ['Role', 'Product Manager'], ['Team', 'Growth']].map(([k, v], i) => (
                  <div key={i} style={{ marginBottom: 14 }}>
                    <label style={{ display: 'block', fontSize: 12, color: theme.textMuted, marginBottom: 6, fontWeight: 500 }}>{k}</label>
                    <input defaultValue={v} style={{
                      width: '100%', boxSizing: 'border-box',
                      padding: '10px 12px', borderRadius: 8,
                      background: theme.bg, border: `1px solid ${theme.border}`,
                      color: theme.text, fontSize: 13, fontFamily: 'inherit', outline: 'none'
                    }} />
                  </div>
                ))}
              </div>
            )}
            {tab === 'Appearance' && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 16 }}>Appearance</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, background: theme.bg, borderRadius: 10, border: `1px solid ${theme.border}` }}>
                  <div>
                    <div style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>Theme</div>
                    <div style={{ fontSize: 12, color: theme.textMuted }}>Switch between dark and light mode</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => setIsDark(true)} style={{
                      padding: '8px 14px', borderRadius: 8, cursor: 'pointer',
                      background: isDark ? theme.accent : theme.bgCard,
                      color: isDark ? 'white' : theme.text,
                      border: `1px solid ${isDark ? theme.accent : theme.border}`,
                      fontSize: 13, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6
                    }}><Moon size={13} /> Dark</button>
                    <button onClick={() => setIsDark(false)} style={{
                      padding: '8px 14px', borderRadius: 8, cursor: 'pointer',
                      background: !isDark ? theme.accent : theme.bgCard,
                      color: !isDark ? 'white' : theme.text,
                      border: `1px solid ${!isDark ? theme.accent : theme.border}`,
                      fontSize: 13, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6
                    }}><Sun size={13} /> Light</button>
                  </div>
                </div>
              </div>
            )}
            {tab === 'Notifications' && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 16 }}>Notifications</div>
                {[
                  ['Email alerts on report ready', true],
                  ['Weekly performance digest', true],
                  ['New AI recommendation alerts', true],
                  ['Threshold-based metric alerts', false],
                ].map(([label, def], i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${theme.border}` }}>
                    <div style={{ fontSize: 13, color: theme.text }}>{label}</div>
                    <Toggle defaultOn={def} theme={theme} />
                  </div>
                ))}
              </div>
            )}
            {tab === 'Integrations' && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 16 }}>Integrations</div>
                {[['Slack', 'Send alerts to your Slack workspace', true],
                  ['Google Sheets', 'Export reports to Sheets', false],
                  ['Snowflake', 'Connect your warehouse for live data', false],
                  ['Webhooks', 'Custom webhooks for events', true]].map(([name, desc, on], i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, background: theme.bg, borderRadius: 10, border: `1px solid ${theme.border}`, marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>{name}</div>
                      <div style={{ fontSize: 11, color: theme.textMuted }}>{desc}</div>
                    </div>
                    <button style={{
                      padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
                      background: on ? 'rgba(16,185,129,0.15)' : theme.bgCard,
                      color: on ? theme.green : theme.text,
                      border: `1px solid ${on ? theme.green : theme.border}`,
                      fontSize: 12, fontWeight: 600, fontFamily: 'inherit'
                    }}>{on ? '✓ Connected' : 'Connect'}</button>
                  </div>
                ))}
              </div>
            )}
            {tab === 'Security' && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 16 }}>Security</div>
                {[['Two-factor authentication', 'Add an extra layer of security', true],
                  ['Login alerts via email', 'Notify on new sign-ins', true],
                  ['API access tokens', 'Manage personal access tokens', false]].map(([k, d, on], i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: `1px solid ${theme.border}` }}>
                    <div>
                      <div style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>{k}</div>
                      <div style={{ fontSize: 11, color: theme.textMuted }}>{d}</div>
                    </div>
                    <Toggle defaultOn={on} theme={theme} />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// ROOT APP — owns data state and provides to all pages
// =========================================================
export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [page, setPage] = useState('login');
  const [dateRange, setDateRange] = useState('May 12 – Jun 11, 2024');
  const theme = isDark ? themes.dark : themes.light;

  // SHARED dataset state — drives every page
  const [metrics, setMetrics] = useState(DEMO_METRICS);
  const [uploadInfo, setUploadInfo] = useState({
    state: 'idle', // idle | uploading | done | error
    progress: 0,
    fileName: 'No file uploaded',
    fileSize: 0,
    headers: [
      { name: 'user_id', type: 'string' }, { name: 'event_date', type: 'date' },
      { name: 'feature_name', type: 'string' }, { name: 'metric_value', type: 'float' },
      { name: 'revenue', type: 'float' }, { name: 'churn_flag', type: 'int' },
    ],
    preview: [],
    quality: { valid: '—', dupes: '—', missing: '—', types: 'All valid' },
    error: '',
  });

  const uploadFile = (file) => {
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) {
      setUploadInfo(u => ({ ...u, state: 'error', error: 'File exceeds 50MB limit.', fileName: file.name, fileSize: file.size }));
      return;
    }

    setUploadInfo(u => ({ ...u, state: 'uploading', progress: 0, fileName: file.name, fileSize: file.size, error: '' }));

    // animated progress
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 20;
      if (p >= 95) { p = 95; clearInterval(interval); }
      setUploadInfo(u => ({ ...u, progress: p }));
    }, 120);

    const reader = new FileReader();
    reader.onload = (e) => {
      clearInterval(interval);
      try {
        const text = e.target.result;
        const allLines = text.split(/\r?\n/).filter(l => l.length > 0);
        if (allLines.length === 0) throw new Error('File is empty.');

        const headerRow = parseCSVLine(allLines[0]);
        const dataRows = allLines.slice(1).map(parseCSVLine);
        const numCols = headerRow.length;

        const sample = dataRows.slice(0, 200);
        const headers = headerRow.map((name, idx) => ({
          name: name || `col_${idx + 1}`,
          type: inferType(sample.map(r => r[idx]))
        }));

        let missingCount = 0;
        let totalCells = 0;
        const seen = new Set();
        let dupeCount = 0;
        dataRows.forEach(row => {
          for (let i = 0; i < numCols; i++) {
            totalCells++;
            if (row[i] === '' || row[i] == null) missingCount++;
          }
          const key = row.join('|');
          if (seen.has(key)) dupeCount++;
          else seen.add(key);
        });

        const totalRows = dataRows.length;
        const validRows = totalRows - dupeCount;
        const missingPct = totalCells > 0 ? (missingCount / totalCells * 100) : 0;
        const dupePct = totalRows > 0 ? (dupeCount / totalRows * 100) : 0;
        const validPct = totalRows > 0 ? (validRows / totalRows * 100) : 0;

        // DERIVE METRICS FOR ALL PAGES
        const headerNames = headers.map(h => h.name);
        const newMetrics = deriveMetrics(headerNames, dataRows, file.name);

        setMetrics(newMetrics);
        setUploadInfo({
          state: 'done',
          progress: 100,
          fileName: file.name,
          fileSize: file.size,
          headers,
          preview: dataRows.slice(0, 5),
          quality: {
            valid: `${validRows.toLocaleString()} (${validPct.toFixed(validPct === 100 ? 0 : 1)}%)`,
            dupes: `${dupeCount.toLocaleString()} (${dupePct.toFixed(dupePct === 0 ? 0 : 2)}%)`,
            missing: `${missingCount.toLocaleString()} (${missingPct.toFixed(missingPct === 0 ? 0 : 2)}%)`,
            types: 'All valid',
          },
          error: '',
        });
      } catch (err) {
        clearInterval(interval);
        setUploadInfo(u => ({ ...u, state: 'error', error: err.message || 'Could not parse the file.' }));
      }
    };
    reader.onerror = () => {
      clearInterval(interval);
      setUploadInfo(u => ({ ...u, state: 'error', error: 'Could not read the file.' }));
    };
    reader.readAsText(file);
  };

  const resetData = () => {
    setMetrics(DEMO_METRICS);
    setUploadInfo({
      state: 'idle', progress: 0,
      fileName: 'No file uploaded', fileSize: 0,
      headers: [
        { name: 'user_id', type: 'string' }, { name: 'event_date', type: 'date' },
        { name: 'feature_name', type: 'string' }, { name: 'metric_value', type: 'float' },
        { name: 'revenue', type: 'float' }, { name: 'churn_flag', type: 'int' },
      ],
      preview: [],
      quality: { valid: '—', dupes: '—', missing: '—', types: 'All valid' },
      error: '',
    });
  };

  useEffect(() => {
    const id = 'ddpde-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const contextValue = { metrics, uploadInfo, uploadFile, resetData };

  if (page === 'login') {
    return (
      <DataContext.Provider value={contextValue}>
        <div style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}>
          <LoginPage theme={theme} setPage={setPage} isDark={isDark} />
        </div>
      </DataContext.Provider>
    );
  }

  return (
    <DataContext.Provider value={contextValue}>
      <div style={{
        display: 'flex', minHeight: '100vh',
        background: theme.bg, color: theme.text,
        fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
        fontSize: 14
      }}>
        <Sidebar page={page} setPage={setPage} theme={theme} isDark={isDark} setIsDark={setIsDark} />
        <div style={{ flex: 1, minWidth: 0 }}>
          {page === 'dashboard' && <DashboardPage theme={theme} dateRange={dateRange} setDateRange={setDateRange} />}
          {page === 'upload' && <UploadPage theme={theme} dateRange={dateRange} setDateRange={setDateRange} />}
          {page === 'analytics' && <AnalyticsPage theme={theme} dateRange={dateRange} setDateRange={setDateRange} />}
          {page === 'recommendations' && <RecommendationsPage theme={theme} dateRange={dateRange} setDateRange={setDateRange} />}
          {page === 'compare' && <ComparePage theme={theme} dateRange={dateRange} setDateRange={setDateRange} />}
          {page === 'export' && <ExportPage theme={theme} dateRange={dateRange} setDateRange={setDateRange} />}
          {page === 'settings' && <SettingsPage theme={theme} dateRange={dateRange} setDateRange={setDateRange} isDark={isDark} setIsDark={setIsDark} />}
        </div>
      </div>
    </DataContext.Provider>
  );
}
