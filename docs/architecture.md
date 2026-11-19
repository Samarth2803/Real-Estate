# System Architecture & Design Overview

## 1. Multi-Tier Architecture

```mermaid
graph TD
    Client["Frontend (React 18 + Vite + Tailwind CSS)"]
    API["Backend Gateway (Node.js + Express.js)"]
    DB[("Database (MongoDB)")]
    ML["AI / ML Prediction Service (Python + FastAPI)"]

    Client -->|REST / JSON Requests| API
    API -->|Mongoose Queries| DB
    API -->|HTTP Prediction Requests| ML
    Client -.->|Direct ML / Chat Queries if needed| ML
```

## 2. Core Functional Modules
1. **User Authentication & Authorization**: Role-based access (Buyer, Seller, Admin) backed by JWT and bcrypt.
2. **Property Discovery & Search Engine**: Multi-faceted filter queries indexing location, BHK, budget, property type, and amenities.
3. **ML Price Valuation Engine**: Multiple regression and ensemble models (Linear Regression, Random Forest, Gradient Boosting) generating Estimated Market Value, confidence ranges, and price per sq.ft.
4. **Content-Based Recommendation Engine**: Calculates similarity metrics based on user preference vectors and shortlisted properties.
5. **Investment & Rental Analytics Engine**: Quantitative evaluation of price trends, rental yield estimates, and risk scores.
6. **Administration & Listing Moderation**: Quality assurance workflows with automated anomaly detection for outlier prices or duplicate spam.
