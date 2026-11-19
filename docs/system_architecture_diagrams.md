# Real Estate Hub — System Architecture & UML Diagrams

## 1. System Architecture Diagram

```mermaid
graph TD
    subgraph Client Layer
        Browser["React 18 SPA (Vite + Tailwind CSS)"]
        ChatbotUI["AI Assistant Widget"]
        MapUI["Interactive Locality Map"]
    end

    subgraph API Gateway & Backend Layer
        ExpressServer["Node.js / Express REST API (:5000)"]
        AuthMiddleware["JWT Authentication & RBAC"]
        ValidationMiddleware["Input Validation & Anomaly Checks"]
        RouteHandlers["Routes: Auth, Properties, Favorites, Inquiries, Admin"]
    end

    subgraph Machine Learning Layer
        FastAPIServer["FastAPI Python Service (:8000)"]
        ModelPipeline["Gradient Boosting Regressor (.joblib)"]
        PreprocPipeline["OneHotEncoder + StandardScaler"]
    end

    subgraph Persistence Layer
        DB[("MongoDB / Atlas Database")]
        StoreAdapter["Resilient Data Adapter (dbStore.js)"]
    end

    Browser -->|HTTP / JSON| ExpressServer
    ChatbotUI -->|POST /api/chat| ExpressServer
    MapUI -->|Locality Query| ExpressServer

    ExpressServer --> AuthMiddleware
    AuthMiddleware --> ValidationMiddleware
    ValidationMiddleware --> RouteHandlers

    RouteHandlers -->|Query / Mutate| StoreAdapter
    StoreAdapter --> DB

    RouteHandlers -->|HTTP POST /predict| FastAPIServer
    FastAPIServer --> PreprocPipeline
    PreprocPipeline --> ModelPipeline
```

---

## 2. Use Case Diagram

```mermaid
graph LR
    Buyer((Buyer))
    Seller((Seller))
    Admin((Administrator))

    subgraph Real Estate Hub Platform
        UC1[Register & Login]
        UC2[Search & Filter Properties]
        UC3[View Property Details & Photos]
        UC4[Save to Favorites]
        UC5[Compare 2-4 Properties]
        UC6[Predict Property Value via ML]
        UC7[View Investment & Rental Yield]
        UC8[Chat with AI Assistant]
        UC9[Submit Inquiry to Seller]
        UC10[Post & Manage Properties]
        UC11[View Listing Views & Analytics]
        UC12[Moderate & Approve Listings]
        UC13[Review Fraud Anomaly Alerts]
        UC14[Manage Registered Users]
    end

    Buyer --> UC1
    Buyer --> UC2
    Buyer --> UC3
    Buyer --> UC4
    Buyer --> UC5
    Buyer --> UC6
    Buyer --> UC7
    Buyer --> UC8
    Buyer --> UC9

    Seller --> UC1
    Seller --> UC10
    Seller --> UC11
    Seller --> UC6

    Admin --> UC1
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14
```

---

## 3. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USER ||--o{ PROPERTY : "lists"
    USER ||--o{ INQUIRY : "sends / receives"
    USER ||--o{ FAVORITE : "shortlists"
    USER ||--o{ PREDICTION : "generates"
    PROPERTY ||--o{ INQUIRY : "receives"
    PROPERTY ||--o{ FAVORITE : "included in"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "buyer | seller | admin"
        string phone
        string city
        date createdAt
    }

    PROPERTY {
        ObjectId _id PK
        string title
        string description
        string propertyType
        string listingType "Sale | Rent"
        number price
        number pricePerSqFt
        string city
        string locality
        number area
        string bhk
        number bathrooms
        string propertyAge
        string furnishing
        boolean isSuspicious
        string status "approved | pending | rejected"
        ObjectId seller FK
        date createdAt
    }

    INQUIRY {
        ObjectId _id PK
        ObjectId property FK
        ObjectId seller FK
        ObjectId buyer FK
        string name
        string email
        string phone
        string message
        string status "pending | contacted"
        date createdAt
    }

    FAVORITE {
        ObjectId _id PK
        ObjectId user FK
        ObjectId property FK
        date createdAt
    }

    PREDICTION {
        ObjectId _id PK
        ObjectId user FK
        number predictedPrice
        number pricePerSqFt
        number confidenceScore
        string modelUsed
        date createdAt
    }
```

---

## 4. Machine Learning Pipeline Workflow

```mermaid
graph TD
    RawData["Dataset: 1,500 Records (Kolhapur, Pune, MH)"] --> Cleaning["Data Cleaning & Outlier Removal"]
    Cleaning --> FeatureEng["Feature Engineering: Price/sq.ft, BHK Layout, Age Multipliers"]
    FeatureEng --> Preprocessing["ColumnTransformer: StandardScaler (Area, Baths) + OneHotEncoder (Locality, Type, BHK, Age)"]
    Preprocessing --> Split["80% Train Set / 20% Test Set"]

    Split --> Model1["Linear Regression (R² = 0.9038)"]
    Split --> Model2["Random Forest (R² = 0.9591)"]
    Split --> Model3["Gradient Boosting (R² = 0.9676)"]

    Model1 --> Comparison["Evaluate: MAE, RMSE, R² Score"]
    Model2 --> Comparison
    Model3 --> Comparison

    Comparison --> BestModel["Select Gradient Boosting Regressor (R² = 0.9676, MAE = ₹6.77L)"]
    BestModel --> ExportJoblib["Serialize to property_price_model.joblib"]
    ExportJoblib --> FastAPIService["FastAPI Endpoint (POST /predict)"]
    FastAPIService --> Client["Interactive React Valuation Page"]
```
