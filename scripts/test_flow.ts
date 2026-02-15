
const BASE_URL = 'http://localhost:3000/api';

async function runTest() {
    try {
        console.log('--- Starting Integration Test ---');

        // 1. Register a Cab
        console.log('1. Registering Cab...');
        let res = await fetch(`${BASE_URL}/cabs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                driverName: 'John Doe',
                capacity: 4,
                currentLat: 12.9716, // Bangalore
                currentLng: 77.5946
            })
        });

        let cabData: any = {};
        try {
            cabData = await res.json();
        } catch (e) {
            console.error("Failed to parse Cab JSON:", e);
        }

        if (!res.ok) throw new Error(JSON.stringify(cabData));
        console.log('Cab Created:', cabData.id);

        // 2. Create a User
        console.log('2. Creating User...');
        res = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Alice Smith',
                email: `alice_${Date.now()}@example.com`
            })
        });
        let userData: any = {};
        try {
            userData = await res.json();
        } catch (e) {
            console.error("Failed to parse User JSON:", e);
        }

        if (!res.ok) throw new Error(JSON.stringify(userData));
        console.log('User Created:', userData.id);

        // 3. Create a Booking (Airport -> City)
        // Airport: 13.1986, 77.7066 (KIAL)
        // City: 12.9716, 77.5946 (MG Road)
        console.log('3. Creating Booking...');
        res = await fetch(`${BASE_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: userData.id,
                sourceLat: 13.1986,
                sourceLng: 77.7066,
                destLat: 12.9716,
                destLng: 77.5946
            })
        });
        let bookingData: any = {};
        try {
            bookingData = await res.json();
        } catch (e) {
            console.error("Failed to parse Booking JSON:", e);
        }

        if (!res.ok) throw new Error(JSON.stringify(bookingData));
        console.log('Booking Result:', bookingData);

        console.log('--- Test Completed Successfully ---');
    } catch (error: any) {
        console.error('Test Failed:', error.message);
    }
}

runTest();
