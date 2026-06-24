#!/usr/bin/env node

/**
 * Script to generate bcrypt hash for passwords
 * Usage: node create-admin.js
 */

const bcryptjs = require('bcryptjs');
const readline = require('readline');
const pool = require('./src/config/database');
require('dotenv').config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function createAdmin() {
  console.log('\n=== Create Admin User ===\n');

  const question = (prompt) => {
    return new Promise((resolve) => {
      rl.question(prompt, (answer) => {
        resolve(answer);
      });
    });
  };

  try {
    const username = await question('Admin Username: ');
    const password = await question('Admin Password: ');
    const email = await question('Admin Email: ');

    console.log('\nHashing password...');
    const hashedPassword = await bcryptjs.hash(password, 10);

    console.log('\nInserting admin user into database...');
    const result = await pool.query(
      'INSERT INTO admin_users (username, password, email) VALUES ($1, $2, $3) RETURNING id, username, email',
      [username, hashedPassword, email]
    );

    console.log('\n✓ Admin user created successfully!');
    console.log('User:', result.rows[0]);

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Error:', error.message);
    rl.close();
    process.exit(1);
  }
}

createAdmin();
