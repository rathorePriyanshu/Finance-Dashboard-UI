# Finance Dashboard UI

A frontend dashboard for tracking and understanding financial activity, built with React, TypeScript, Tailwind CSS, and Zustand.

---

## Live Demo

https://finance-dashboard-ui-alpha-ebon.vercel.app/

## Repository

https://github.com/rathorePriyanshu/Finance-Dashboard-UI

---

## Overview

This project provides a simple interface to:

* View financial summaries (balance, income, expenses)
* Explore and manage transactions
* Understand spending patterns through basic insights

The focus was on structuring data flow and keeping the UI predictable as state changes.

---

## Features

### Dashboard

* Summary cards (balance, income, expenses)
* Time-based chart (1Y / 6M / 3M)
* Category breakdown (donut chart)

### Transactions

* List view with date, amount, category, type
* Search (debounced), filtering, sorting
* Pagination
* Add / edit / delete (admin only)

### Role Simulation

* Viewer: read-only
* Admin: can modify transactions
* Role switch via dropdown (persisted locally)

### Insights

* Highest spending category
* Month-over-month comparison
* Basic savings opportunity from recurring expenses

---

## Tech Stack

* React + TypeScript
* Tailwind CSS
* Zustand
* React Router
* Recharts

---

## Approach

* Zustand is used for shared state (transactions, filters, role)
* Derived data (charts, insights, summaries) is computed via utility functions
* Components focus only on rendering
* `useMemo` is used to avoid unnecessary recalculations

---

## Notes

* No backend is used; data is managed locally
* Role-based behavior is simulated as per assignment requirements
* Empty states and edge cases are handled to keep the UI stable

---

## Setup

```bash
git clone https://github.com/rathorePriyanshu/Finance-Dashboard-UI
cd Finance-Dashboard-UI
npm install
npm run dev
```
