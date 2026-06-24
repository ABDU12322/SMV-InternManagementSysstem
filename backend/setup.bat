@echo off
REM Script to set up the database and create initial admin user for Windows

echo =========================================
echo Intern Management Portal - Initial Setup
echo =========================================
echo.

setlocal enabledelayedexpansion

echo Enter PostgreSQL connection details:
set /p DB_HOST="PostgreSQL Host (default: localhost): "
if "!DB_HOST!"=="" set DB_HOST=localhost

set /p DB_PORT="PostgreSQL Port (default: 5432): "
if "!DB_PORT!"=="" set DB_PORT=5432

set /p DB_USER="PostgreSQL User (default: postgres): "
if "!DB_USER!"=="" set DB_USER=postgres

set /p DB_PASSWORD="PostgreSQL Password: "

set /p DB_NAME="Database Name (default: intern_management): "
if "!DB_NAME!"=="" set DB_NAME=intern_management

echo.
echo Creating database...

REM Create database
psql -h !DB_HOST! -p !DB_PORT! -U !DB_USER! -c "CREATE DATABASE !DB_NAME!;" 2>nul

if %ERRORLEVEL% equ 0 (
    echo ^OK Database created successfully
) else (
    echo ^OK Database already exists
)

echo.
echo Running database schema...

REM Run schema
set PGPASSWORD=!DB_PASSWORD!
psql -h !DB_HOST! -p !DB_PORT! -U !DB_USER! -d !DB_NAME! -f database.sql

if %ERRORLEVEL% equ 0 (
    echo ^OK Database schema applied successfully
) else (
    echo ^OK Error applying schema
    exit /b 1
)

echo.
echo Creating admin user...
set /p ADMIN_USERNAME="Admin Username: "
set /p ADMIN_PASSWORD="Admin Password: "
set /p ADMIN_EMAIL="Admin Email: "

echo.
echo Admin user setup complete!
echo Please use the following command to create the admin user:
echo.
echo set PGPASSWORD=!DB_PASSWORD!
echo psql -h !DB_HOST! -p !DB_PORT! -U !DB_USER! -d !DB_NAME!
echo.
echo Then run the SQL:
echo INSERT INTO admin_users (username, password, email) VALUES ('!ADMIN_USERNAME!', 'BCRYPT_HASH_HERE', '!ADMIN_EMAIL!');
echo.
echo For password '!ADMIN_PASSWORD!', use Node.js to generate bcrypt hash:
echo node -e "require('bcryptjs').hash('!ADMIN_PASSWORD!', 10, (err, hash) => console.log(hash))"
echo.

endlocal
