// Test database connection and admin user
require('dotenv').config();
const mysql = require('mysql2/promise');

async function testDatabase() {
    console.log('🔍 Testing database connection...\n');

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'peminjaman_alat'
        });

        console.log('✅ Database connection successful!\n');

        // Check if admin user exists
        const [users] = await connection.query(
            'SELECT id, username, role, LEFT(password, 30) as password_preview FROM users WHERE username = ?',
            ['admin']
        );

        if (users.length === 0) {
            console.log('❌ Admin user NOT found in database!');
            console.log('   Run: mysql -u root -p < database/database.sql');
        } else {
            console.log('✅ Admin user found:');
            console.log('   ID:', users[0].id);
            console.log('   Username:', users[0].username);
            console.log('   Role:', users[0].role);
            console.log('   Password hash preview:', users[0].password_preview);
        }

        await connection.end();
    } catch (error) {
        console.log('❌ Database connection failed!');
        console.log('   Error:', error.message);

        if (error.code === 'ER_BAD_DB_ERROR') {
            console.log('\n   Database "peminjaman_alat" does not exist!');
            console.log('   Run: mysql -u root -p < database/database.sql');
        } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('\n   Access denied! Check your DB credentials in .env file');
        }
    }
}

testDatabase();
