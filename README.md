# Payment Gateway Integration Demo

This project is a simple interface built to learn and experiment with payment gateway integrations.  
It simulates real-world payment flows including initiating transactions, handling responses, and verifying payments.

## Purpose

The goal of this project is to understand:
- How payment gateways work under the hood
- Transaction flow (init → pay → verify)
- Handling success/failure responses
- Webhooks and payment confirmation
- Secure backend practices for payments

## Tech Stack

- Backend: Node.js (Express)
- Database: MongoDB
- Payment Gateway: (e.g. Paystack / Flutterwave / Stripe)
- HTTP Client: Axios / Fetch

## Features

- Initiate payment transactions
- Redirect to payment gateway
- Verify transactions after payment
- Store transaction records
- Basic error handling

## Credit
Interface was designed using Lovable.