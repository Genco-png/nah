// Generate correct password hash for admin123
const bcrypt = require('bcryptjs');

async function generateHash() {
    const password = 'admin123';

    console.log('Generating bcrypt hash for password:', password);

    const hash = await bcrypt.hash(password, 10);

    console.log('\nGenerated hash:');
    console.log(hash);

    // Test the hash
    const isValid = await bcrypt.compare(password, hash);
    console.log('\nHash validation:', isValid ? '✅ Valid' : '❌ Invalid');

    console.log('\n--- SQL to update admin user ---');
    console.log(`UPDATE users SET password = '${hash}' WHERE username = 'admin';`);
}

generateHash();
