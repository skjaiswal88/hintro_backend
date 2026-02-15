
const BASE_URL = 'http://localhost:3000/api';

async function simulateLoad() {
    console.log('--- Starting Load Test ---');

    // 1. Setup: Create Cabs and Users first
    console.log('Setting up Cabs and Users...');
    // Create 5 Cabs
    for (let i = 0; i < 5; i++) {
        await fetch(`${BASE_URL}/cabs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ driverName: `Driver ${i}`, capacity: 4, currentLat: 12.9716, currentLng: 77.5946 })
        });
    }

    // Create 20 Users
    const userIds = [];
    for (let i = 0; i < 20; i++) {
        const res = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: `User ${i}`, email: `user${i}_${Date.now()}@test.com` })
        });
        const data = await res.json();
        userIds.push(data.id);
    }

    console.log(`Created 5 Cabs and ${userIds.length} Users. Starting concurrent bookings...`);

    // 2. Fire concurrent bookings
    // Airport (Fixed Source) -> Random Dest around City
    const airport = { lat: 13.1986, lng: 77.7066 };

    const bookingPromises = userIds.map(userId => {
        // Random dest variance
        const destLat = 12.9716 + (Math.random() * 0.05);
        const destLng = 77.5946 + (Math.random() * 0.05);

        return fetch(`${BASE_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId,
                sourceLat: airport.lat,
                sourceLng: airport.lng,
                destLat: destLat,
                destLng: destLng
            })
        }).then(res => res.json());
    });

    const start = Date.now();
    const results = await Promise.all(bookingPromises);
    const duration = Date.now() - start;

    console.log(`Processed ${results.length} bookings in ${duration}ms`);
    console.log('--- Load Test Completed ---');
}

simulateLoad();
