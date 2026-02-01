const bcrypt = require('bcryptjs');

// Test password hash
const password = 'admin123';
const hash = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';

console.log('Testing password hash...');
console.log('Password:', password);
console.log('Hash:', hash);

bcrypt.compare(password, hash, (err, result) => {
    if (err) {
        console.error('Error:', err);
        return;
    }

    console.log('\n✅ Password match:', result);

    if (result) {
        console.log('✅ Hash is valid! Login should work.');
    } else {
        console.log('❌ Hash is invalid! Need to fix database.');
    }
});

// Generate new hash jika diperlukan
console.log('\nGenerating new hash for reference...');
bcrypt.hash(password, 10, (err, newHash) => {
    if (err) {
        console.error('Error:', err);
        return;
    }
    console.log('New hash:', newHash);
});
