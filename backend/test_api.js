// Test login API endpoint using native fetch
async function testLogin() {
    console.log('🔍 Testing login API endpoint...\n');

    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: 'admin',
                password: 'admin123'
            })
        });

        const data = await response.json();

        if (response.ok) {
            console.log('✅ Login successful!');
            console.log('   Status:', response.status);
            console.log('   Token:', data.token.substring(0, 50) + '...');
            console.log('   User:', data.user);
        } else {
            console.log('❌ Login failed!');
            console.log('   Status:', response.status);
            console.log('   Message:', data.message || data);
        }
    } catch (error) {
        console.log('❌ Error connecting to server!');
        console.log('   Error:', error.message);
        console.log('\n   Make sure backend is running: npm run dev');
    }
}

testLogin();
