// ============================================================
// Hotel Dashboard Data
// Source: Hotel booking dataset | Resort + City Hotel | 2015-2017
// External: Eurostat (Portugal hotel nights & occupancy)
// ============================================================

const hotelData = {

    kpis: {
        totalBookings: 85373,
        cancelledBookings: 28441,
        cancellationRate: 33.3,
        revenueLost: 12250940,
        revenueRetained: 18844515,
        avgADR: 104.5,
        avgLossPerCancel: 279,
        occupancyRate: 66.7
    },

    monthlyRevenueLost: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        values: [366333,479512,745763,1158726,1265296,1465919,1777973,2210393,1001155,826719,428053,525098]
    },

    monthlyBookings: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        completed: [1868,2308,2590,2550,2535,2038,3137,3257,2102,2577,1976,2017],
        cancelled: [325,795,763,1059,1024,1007,1436,1637,1006,978,461,631]
    },

    hotelComparison: {
        labels: ['City Hotel','Resort Hotel'],
        revenueLost: [8040000, 4210940],
        revenueRetained: [12500000, 6344515],
        cancelRate: [42.2, 28.1]
    },

    channelCancelRate: {
        labels: ['TA/TO','GDS','Direct','Corporate'],
        values: [31.2, 20.3, 15.0, 12.8],
        colors: ['#E24B4A','#E8A020','#1D9E75','#1D9E75']
    },

    segmentData: {
        labels: ['Online TA','Groups','Offline TA/TO','Aviation','Corporate','Direct'],
        completed: [64.4, 72.1, 85.1, 85.2, 87.8, 85.2],
        cancelled: [35.6, 27.9, 14.9, 14.8, 12.2, 14.8]
    },

    channelADR: {
        labels: ['Direct','TA/TO','GDS','Corporate'],
        values: [116.11, 110.20, 123.10, 71.40],
        colors: ['#1D9E75','#E24B4A','#534AB7','#534AB7']
    },

    specialRequests: {
        labels: ['0 requests','1 request','2 requests','3 requests','4 requests','5 requests'],
        cancelRates: [33.7, 22.6, 21.5, 17.4, 10.9, 5.6],
        bookings: [42784, 32626, 12714, 2423, 322, 40]
    },

    leadTime: {
        labels: ['Same week','1 month','1–3 months','3–6 months','6–12 months','1yr+'],
        cancelRates: [8.4, 25.6, 32.2, 35.1, 39.8, 41.8]
    },

    guestType: {
        newGuest: { cancelRate: 28.5, bookings: 82453 },
        repeatGuest: { cancelRate: 8.3, bookings: 2920 }
    },

    portugaltourism: {
        labels: ['2015','2016','2017'],
        nationalArrivals: [11723, 13359, 15432],
        hotelBookings: [18200, 35000, 32173],
        occupancyRate: [42.1, 46.3, 49.8]
    },

    recommendations: [
        {
            lever: '① Booking Channel',
            action: 'Grow direct bookings',
            impact: 'Cut cancel rate from 31% to 15%',
            color: '#1D9E75'
        },
        {
            lever: '② Guest Engagement',
            action: 'Encourage special requests at booking',
            impact: 'Halve cancellation risk',
            color: '#534AB7'
        },
        {
            lever: '③ Guest Loyalty',
            action: 'Build a loyalty programme',
            impact: 'Repeat guests cancel 3.4× less often',
            color: '#1D9E75'
        }
    ]
}