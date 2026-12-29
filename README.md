# Salon Booking API

A REST API where customers book salon stylists.
Built with Node.js, Express, PostgreSQL and Sequelize.

## Live API

https://salon-booking-api-wdzo.onrender.com

The free server sleeps when unused, so the first request may take about a minute.
## Setup

1. Run `npm install`
2. Create a PostgreSQL database called `salon_db`
3. Copy `.env.example` to `.env` and fill in your values
4. Run `npx sequelize-cli db:migrate`
5. Run `node index.js` (the app runs on http://localhost:7000)
6. Run tests with `npm test`

## Environment variables

- `DATABASE_URL`: PostgreSQL connection address
- `JWT_SECRET`: long random text used to sign login tokens

## Roles

- customer and provider (stylist) can register
- admin: register a normal account, then change its role to `admin` in the database

## Timezone

All dates and times, including stylist working hours, are in UTC.
Nigeria time is UTC+1.

## Endpoints

| Method and path | Who |
|---|---|
| POST /auth/register | Anyone |
| POST /auth/login | Anyone |
| GET /services | Logged in |
| POST /services | Admin, provider |
| PATCH /services/:id | Admin, owning provider |
| DELETE /services/:id | Admin, owning provider |
| PUT /providers/:id/availability | Admin, that provider |
| GET /providers/:id/slots?date=YYYY-MM-DD | Logged in |
| POST /bookings | Customer |
| GET /bookings | Own bookings; admin sees all |
| GET /bookings/:id | Customer, stylist, admin |
| PATCH /bookings/:id/status | Assigned stylist, admin |
| DELETE /bookings/:id | Owning customer, admin |

## Booking rules

- No double booking (transaction with a lock on the stylist)
- Only within working hours, never in the past
- The server calculates the end time
- Customers cancel at least 2 hours before
- Status: pending, confirmed, completed; pending or confirmed can be cancelled