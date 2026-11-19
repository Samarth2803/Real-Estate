# 50+ Final Year B.Tech CSE Viva Questions & Answers

## "Real Estate Hub — AI-Powered Property Discovery, Price Prediction & Recommendation Platform"

---

### Category 1: Project Overview & Architecture
#### Q1: What is the main objective of the Real Estate Hub project?
**Answer**: Real Estate Hub is an integrated real-estate marketplace and valuation platform designed to eliminate pricing opacity and fraudulent listings. It combines full-stack web engineering (React, Node.js, Express, MongoDB) with machine learning (Gradient Boosting, Random Forest) to provide accurate fair market property valuations, content-based property recommendations, investment yield forecasting, and automated anomaly detection.

#### Q2: What is the architecture of your system?
**Answer**: It follows a 3-tier decoupled microservice-ready architecture:
1. **Presentation Layer**: Single Page Application built using React 18, Vite, and Tailwind CSS.
2. **Business & API Layer**: RESTful API server powered by Node.js and Express.js, handling JWT authentication, role authorization, and database persistence.
3. **AI/ML Layer**: Dedicated Python service (FastAPI / Scikit-Learn) serving trained regression pipelines, with local ensemble fallback in Node.js.
4. **Data Layer**: MongoDB / Mongoose storing schema-validated collections.

#### Q3: Why did you choose Kolhapur, Maharashtra as the primary demonstration region?
**Answer**: Most real-estate platforms focus exclusively on Tier-1 metros (Mumbai, Delhi, Bengaluru). Tier-2/Tier-3 regional markets like Kolhapur (with prominent localities like Rajarampuri, Tarabai Park, Shahupuri, Nagala Park, Kasba Bawada) have unique micro-market pricing dynamics and high growth, making it a compelling, localized engineering case study.

---

### Category 2: Machine Learning & Valuation Pipeline
#### Q4: What Machine Learning algorithms did you evaluate for property price prediction?
**Answer**: We trained and evaluated three regression algorithms:
1. **Linear Regression** (Baseline model: R² = 0.9038, MAE = ₹12.12 Lakhs)
2. **Random Forest Regressor** (Ensemble bagging model: R² = 0.9591, MAE = ₹7.21 Lakhs)
3. **Gradient Boosting Regressor** (Sequential boosting model: R² = 0.9676, MAE = ₹6.77 Lakhs)

#### Q5: Which model performed the best and why?
**Answer**: Gradient Boosting Regressor performed the best with an **R² score of 0.9676** and lowest **MAE of ₹6.77 Lakhs**. Gradient Boosting builds trees sequentially, where each new tree corrects the residual errors of prior trees, effectively capturing non-linear interactions between area, locality, and property age.

#### Q6: Explain the evaluation metrics: MAE, RMSE, and R².
**Answer**:
- **MAE (Mean Absolute Error)**: Average absolute magnitude of prediction errors in rupees (\(\frac{1}{n} \sum |y_i - \hat{y}_i|\)).
- **RMSE (Root Mean Squared Error)**: Square root of average squared errors, penalizing large outliers more heavily.
- **R² Score (Coefficient of Determination)**: Proportion of variance in property prices explained by the features (\(1 - \frac{SS_{res}}{SS_{tot}}\)). An R² of 0.9676 means 96.76% of price variance is accounted for by our features.

#### Q7: What features are passed into the ML model?
**Answer**: Locality, property type (Flat, Villa, Plot, Commercial), super built-up area in sq.ft, BHK configuration, number of bathrooms, property age, furnishing level, and parking availability.

#### Q8: How did you preprocess categorical variables?
**Answer**: We used `ColumnTransformer` with `OneHotEncoder(handle_unknown='ignore')` for categorical columns (locality, property type, furnishing) and `StandardScaler` for continuous numerical features (area in sq.ft, bathrooms).

#### Q9: Why does the system provide an estimated price range rather than a single fixed price?
**Answer**: Real-estate valuation inherently involves market uncertainty, negotiation margins, and subjective finishes. Showing a dynamic 95% confidence bounds (±6%) alongside the base estimate prevents misleading users and maintains ethical AI disclosure.

---

### Category 3: Recommendation System & Analytics
#### Q10: How does the AI recommendation engine work?
**Answer**: It uses a Content-Based Filtering approach. A similarity scoring vector evaluates candidates against user preferences (preferred locality weight +25%, budget fit +15%, property type match +15%, BHK match +10%). It outputs a percentage match score (e.g. 96% Match) along with an explainable justification.

#### Q11: How is the Gross Rental Yield calculated?
**Answer**:
$$\text{Gross Rental Yield (\%)} = \left(\frac{\text{Annual Rental Income}}{\text{Property Purchase Price}}\right) \times 100$$
In Kolhapur, residential yields typically range between 3.5% and 4.2%, while commercial spaces yield 6% to 7.5%.

#### Q12: How does the Anomaly Detection / Fraud Detection mechanism work?
**Answer**: It evaluates the listing's derived price per square foot against the rolling historical median benchmark for that specific locality. If a property is listed at >65% below or >350% above the benchmark, it is flagged as a `Potentially Suspicious Listing` with a diagnostic explanation and held in the admin moderation queue.

---

### Category 4: Web Development & Security
#### Q13: How is authentication handled securely?
**Answer**: Using JSON Web Tokens (JWT) and `bcryptjs`. Passwords are salted (cost factor 10) and hashed before saving. On login, `bcrypt.compare()` verifies the credentials and returns a signed JWT bearing the user ID and role (`buyer`, `seller`, `admin`).

#### Q14: How is Role-Based Access Control (RBAC) implemented?
**Answer**: Express middleware inspects the verified JWT payload:
- `protect`: Verifies token signature and checks if user exists.
- `authorize('seller', 'admin')`: Restricts property creation, editing, and deletion to authorized roles.

#### Q15: How does the application handle MongoDB disconnection or offline mode?
**Answer**: The backend implements a resilient Data Adapter pattern (`dbStore.js`). If MongoDB Atlas is reachable, it uses Mongoose queries. If MongoDB is offline, it seamlessly falls back to an in-memory/JSON store pre-loaded with Kolhapur records, ensuring zero demonstration downtime.

---

### Category 5: Viva Quickfire Questions (16 - 50)
- **Q16**: What is Vite and why use it over Create-React-App? *Faster HMR (Hot Module Replacement) powered by ES modules.*
- **Q17**: What are React Hooks used in this project? *`useState`, `useEffect`, `useContext`, `useRef`.*
- **Q18**: What is Tailwind CSS? *A utility-first CSS framework for custom responsive styling without CSS file bloat.*
- **Q19**: What is CORS? *Cross-Origin Resource Sharing, configured to allow frontend (port 5173) to consume backend (port 5000).*
- **Q20**: What is Mongoose? *An Object Data Modeling (ODM) library for MongoDB providing schema validation and middleware hooks.*
- **Q21**: Why use FastAPI for ML serving? *High asynchronous throughput, automatic Pydantic validation, and Swagger documentation.*
- **Q22**: What is Joblib? *A Python library optimized for serializing large NumPy arrays and Scikit-Learn pipelines.*
- **Q23**: What are HTTP status codes used? *200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Internal Server Error).*
- **Q24**: How do you prevent SQL/NoSQL injection? *Using parameterized Mongoose queries and type validation.*
- **Q25**: What is the future scope? *Integration with satellite imagery, automated 3D virtual tours, and land registry blockchain smart contracts.*
