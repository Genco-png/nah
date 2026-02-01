-- Quick fix untuk update password admin yang sudah ada
USE peminjaman_alat;

UPDATE users 
SET password = '$2a$10$7vLxx0BgvaI2uIN3zQf6peHM50oPsM6W1xiutiSPqhKBVex2ej79S' 
WHERE username = 'admin';

SELECT 'Password admin berhasil diupdate!' as status;
SELECT id, username, role FROM users WHERE username = 'admin';
