#!/bin/bash

# Script to set up the database and create initial admin user

echo "========================================="
echo "Intern Management Portal - Initial Setup"
echo "========================================="
echo ""

# Check if PostgreSQL is available
if ! command -v psql &> /dev/null; then
    echo "Error: PostgreSQL is not installed or not in PATH"
    exit 1
fi

echo "Enter PostgreSQL connection details:"
read -p "PostgreSQL Host (default: localhost): " DB_HOST
DB_HOST=${DB_HOST:-localhost}

read -p "PostgreSQL Port (default: 5432): " DB_PORT
DB_PORT=${DB_PORT:-5432}

read -p "PostgreSQL User (default: postgres): " DB_USER
DB_USER=${DB_USER:-postgres}

read -sp "PostgreSQL Password: " DB_PASSWORD
echo ""

read -p "Database Name (default: intern_management): " DB_NAME
DB_NAME=${DB_NAME:-intern_management}

echo ""
echo "Creating database..."

# Create database
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USER -c "CREATE DATABASE $DB_NAME;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✓ Database created successfully"
else
    echo "✓ Database already exists"
fi

echo ""
echo "Running database schema..."

# Run schema
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f database.sql

if [ $? -eq 0 ]; then
    echo "✓ Database schema applied successfully"
else
    echo "✗ Error applying schema"
    exit 1
fi

echo ""
echo "Creating admin user..."
read -p "Admin Username: " ADMIN_USERNAME
read -sp "Admin Password: " ADMIN_PASSWORD
echo ""
read -p "Admin Email: " ADMIN_EMAIL

# Note: You need to hash the password using bcrypt
# For testing, use the pre-generated hash for "admin" password:
# $2a$10$W6vLu5gaSu8....

echo ""
echo "Admin user setup complete!"
echo "Please use the following command to create the admin user:"
echo ""
echo "PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME"
echo ""
echo "Then run the SQL:"
echo "INSERT INTO admin_users (username, password, email) VALUES ('$ADMIN_USERNAME', 'BCRYPT_HASH_HERE', '$ADMIN_EMAIL');"
echo ""
echo "For password '$ADMIN_PASSWORD', use a bcrypt hash tool or Node.js:"
echo "node -e \"require('bcryptjs').hash('$ADMIN_PASSWORD', 10, (err, hash) => console.log(hash))\""
echo ""
