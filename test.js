// test.js
require('dotenv').config();
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

async function test() {
  // Test Register
  let res = await fetch(`${BASE_URL}/api/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ 
      name: "Ayush", 
      email: "ayush@test.com", 
      password: "mypassword" 
    })
  });
  console.log("Register:", await res.json());

  // Test Login
  res = await fetch(`${BASE_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ 
      email: "ayush@test.com", 
      password: "mypassword" 
    })
  });
  console.log("Login:", await res.json());
}

test();
