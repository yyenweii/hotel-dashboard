// ============================================================
// charts.js — All Chart.js configurations
// ============================================================

const RED = '#E24B4A';
const GREEN = '#1D9E75';
const PURPLE = '#534AB7';
const AMBER = '#E8A020';
const NAVY = '#0F172A';
const GREY = '#94A3B8';

const defaultFont = { family: 'Inter, system-ui, sans-serif', size: 12 };

Chart.defaults.font = defaultFont;
Chart.defaults.color = '#64748B';
Chart.defaults.plugins.legend.display = false;

const gridOpts = {
    color: '#F1F5F9',
    drawBorder: false
};

// ── Helpers ──────────────────────────────────────────────
function makeBar(id, labels, values, colors, opts = {}) {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    return new Chart(ctx, {
        type: opts.horizontal ? 'bar' : 'bar',
        data: {
            labels,
            datasets: [{
                data: values,
                backgroundColor: Array.isArray(colors) ? colors : values.map(() => colors),
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            indexAxis: opts.horizontal ? 'y' : 'x',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => opts.prefix
                            ? `${opts.prefix}${ctx.parsed[opts.horizontal ? 'x' : 'y'].toLocaleString()}${opts.suffix || ''}`
                            : `${ctx.parsed[opts.horizontal ? 'x' : 'y'].toLocaleString()}${opts.suffix || ''}`
                    }
                }
            },
            scales: {
                x: { grid: opts.horizontal ? gridOpts : { display: false }, ticks: { font: defaultFont } },
                y: { grid: opts.horizontal ? { display: false } : gridOpts, ticks: { font: defaultFont } }
            }
        }
    });
}

function makeStacked100(id, labels, datasets) {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    return new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true, position: 'bottom', labels: { font: defaultFont, boxWidth: 12 } },
                tooltip: {
                    callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.x.toFixed(1)}%` }
                }
            },
            scales: {
                x: { stacked: true, max: 100, grid: gridOpts, ticks: { callback: v => v + '%' } },
                y: { stacked: true, grid: { display: false } }
            }
        }
    });
}

// ── PAGE 1: Revenue Loss ──────────────────────────────────
makeBar('monthlyLossChart',
    hotelData.monthlyRevenueLost.labels,
    hotelData.monthlyRevenueLost.values,
    hotelData.monthlyRevenueLost.values.map(v =>
        v >= 1500000 ? '#A32D2D' : v >= 1000000 ? RED : '#F09595'
    ),
    { suffix: '', prefix: '€', horizontal: false }
);

makeBar('hotelLossChart',
    hotelData.hotelComparison.labels,
    hotelData.hotelComparison.revenueLost,
    [RED, '#F09595'],
    { horizontal: true, prefix: '€' }
);

makeBar('hotelCancelChart',
    hotelData.hotelComparison.labels,
    hotelData.hotelComparison.cancelRate,
    [RED, '#F09595'],
    { horizontal: true, suffix: '%' }
);

// ── PAGE 2: Travel Agent ──────────────────────────────────
makeBar('channelCancelChart',
    hotelData.channelCancelRate.labels,
    hotelData.channelCancelRate.values,
    hotelData.channelCancelRate.colors,
    { horizontal: true, suffix: '%' }
);

makeStacked100('segmentChart',
    hotelData.segmentData.labels,
    [
        {
            label: 'Completed',
            data: hotelData.segmentData.completed,
            backgroundColor: GREEN
        },
        {
            label: 'Cancelled',
            data: hotelData.segmentData.cancelled,
            backgroundColor: RED
        }
    ]
);

makeBar('agentCancelChart',
    ['Via Agent', 'Direct'],
    [31.2, 15.0],
    [RED, GREEN],
    { suffix: '%' }
);

makeBar('agentADRChart',
    ['Via Agent', 'Direct'],
    [110.20, 116.11],
    [PURPLE, GREEN],
    { prefix: '€' }
);

// ── PAGE 3: Special Requests ──────────────────────────────
makeBar('specialChart',
    hotelData.specialRequests.labels,
    hotelData.specialRequests.cancelRates,
    hotelData.specialRequests.cancelRates.map(v =>
        v > 30 ? RED : v > 20 ? AMBER : GREEN
    ),
    { horizontal: true, suffix: '%' }
);

makeBar('leadTimeChart',
    hotelData.leadTime.labels,
    hotelData.leadTime.cancelRates,
    hotelData.leadTime.cancelRates.map(v =>
        v < 15 ? GREEN : v < 30 ? AMBER : RED
    ),
    { horizontal: true, suffix: '%' }
);

makeBar('guestTypeChart',
    ['New Guest', 'Repeat Guest'],
    [hotelData.guestType.newGuest.cancelRate, hotelData.guestType.repeatGuest.cancelRate],
    [RED, GREEN],
    { suffix: '%' }
);

// External: Tourism comparison
const tourCtx = document.getElementById('tourismChart');
if (tourCtx) {
    new Chart(tourCtx, {
        type: 'line',
        data: {
            labels: hotelData.portugaltourism.labels,
            datasets: [
                {
                    label: 'Portugal National Arrivals (thousands)',
                    data: hotelData.portugaltourism.nationalArrivals,
                    borderColor: PURPLE,
                    backgroundColor: PURPLE + '20',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    yAxisID: 'y'
                },
                {
                    label: 'Hotel Bookings',
                    data: hotelData.portugaltourism.hotelBookings,
                    borderColor: GREEN,
                    backgroundColor: GREEN + '20',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true, position: 'bottom', labels: { font: defaultFont, boxWidth: 12 } }
            },
            scales: {
                y: { grid: gridOpts, title: { display: true, text: 'National Arrivals (000s)' } },
                y1: { position: 'right', grid: { display: false }, title: { display: true, text: 'Hotel Bookings' } }
            }
        }
    });
}

const occCtx = document.getElementById('occupancyChart');
if (occCtx) {
    new Chart(occCtx, {
        type: 'bar',
        data: {
            labels: hotelData.portugaltourism.labels,
            datasets: [{
                label: 'National Occupancy Rate (%)',
                data: hotelData.portugaltourism.occupancyRate,
                backgroundColor: [PURPLE, PURPLE, PURPLE],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true, position: 'bottom', labels: { font: defaultFont, boxWidth: 12 } }
            },
            scales: {
                y: { grid: gridOpts, max: 60, ticks: { callback: v => v + '%' } },
                x: { grid: { display: false } }
            }
        }
    });
}

// ── PAGE 4: Executive ─────────────────────────────────────
makeBar('lever1Chart',
    ['Via Agent', 'Direct'],
    [31.2, 15.0],
    [RED, GREEN],
    { suffix: '%' }
);

makeBar('lever2Chart',
    ['No Request', 'Has Request'],
    [33.7, 21.9],
    [RED, GREEN],
    { suffix: '%' }
);

makeBar('lever3Chart',
    ['New Guest', 'Repeat Guest'],
    [28.5, 8.3],
    [RED, GREEN],
    { suffix: '%' }
);

// Monthly trend line
const trendCtx = document.getElementById('execTrendChart');
if (trendCtx) {
    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: hotelData.monthlyRevenueLost.labels,
            datasets: [{
                label: 'Revenue Lost',
                data: hotelData.monthlyRevenueLost.values,
                borderColor: RED,
                backgroundColor: RED + '15',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: RED
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: gridOpts, ticks: { callback: v => '€' + (v/1000).toFixed(0) + 'K' } },
                x: { grid: { display: false } }
            }
        }
    });
}

// Stacked revenue by hotel
const revCtx = document.getElementById('execRevenueChart');
if (revCtx) {
    new Chart(revCtx, {
        type: 'bar',
        data: {
            labels: hotelData.hotelComparison.labels,
            datasets: [
                {
                    label: 'Retained',
                    data: hotelData.hotelComparison.revenueRetained,
                    backgroundColor: GREEN,
                    borderRadius: 4
                },
                {
                    label: 'Lost',
                    data: hotelData.hotelComparison.revenueLost,
                    backgroundColor: RED,
                    borderRadius: 4
                }
            ]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true, position: 'bottom', labels: { font: defaultFont, boxWidth: 12 } }
            },
            scales: {
                x: { stacked: true, grid: gridOpts, ticks: { callback: v => '€' + (v/1e6).toFixed(0) + 'M' } },
                y: { stacked: true, grid: { display: false } }
            }
        }
    });
}

// ── Tab navigation ────────────────────────────────────────
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    event.target.classList.add('active');
}
