# B.Tech CSE Final Year Project Report Documentation

# Real Estate Hub — AI-Powered Property Discovery, Price Prediction and Recommendation Platform

---

## 1. Abstract
In traditional real estate markets, buyers and sellers frequently encounter severe information asymmetry, inaccurate price quotes, predatory brokerage charges, and fraudulent listings. **Real Estate Hub** addresses these challenges through a centralized, intelligent web application. The platform provides verified property discovery, multi-criteria filtering, side-by-side property comparison, and direct lead generation for **Kolhapur, Maharashtra** and adjoining regional cities. 

A production-grade Machine Learning pipeline is integrated to estimate fair market property values based on locality benchmarks, built-up area, BHK layout, age, and furnishing. Models including Linear Regression, Random Forest Regressor, and Gradient Boosting Regressor were trained on 1,500 property records, with the Gradient Boosting Regressor achieving an optimal coefficient of determination (**R² = 0.9676**, **MAE = ₹6.77 Lakhs**). The platform features content-based recommendations, gross rental yield analytics, a geospatial locality explorer, a real-estate chatbot, and rule-based anomaly detection to flag suspicious listing outliers. Built with React.js, Tailwind CSS, Node.js, Express.js, MongoDB, and FastAPI, the system provides a robust, scalable, and transparent ecosystem for modern property transactions.

---

## 2. Introduction & Problem Statement
### 2.1 Background
Real estate is one of the most critical economic sectors in India. While Tier-1 metros enjoy extensive digital coverage from commercial platforms, Tier-2 and Tier-3 urban centers like Kolhapur (with thriving commercial cores like Shahupuri and established residential localities like Rajarampuri, Tarabai Park, and Nagala Park) often rely on fragmented local brokers and unverified advertisements.

### 2.2 Problem Statement
- **Pricing Opacity**: Prospective buyers lack transparent benchmarks to evaluate whether an asking price represents fair market value.
- **Fraudulent / Misleading Listings**: Unregulated portals allow fake photographs, duplicate ads, or severe price misrepresentations.
- **Fragmented User Journeys**: Property search, valuation, comparison, and seller communication are typically scattered across disparate channels.

---

## 3. Project Objectives
1. Develop a high-performance web platform for discovering residential flats, independent bungalows, plots, and commercial spaces.
2. Build an end-to-end Machine Learning valuation pipeline that estimates property values with confidence intervals based on empirical market data.
3. Formulate a content-based recommendation engine matching user preferences (budget, locality, layout).
4. Implement an investment analytics module computing gross rental yield and 5-year capital appreciation.
5. Provide role-based authorization for Buyers, Sellers, and Administrators with listing moderation and anomaly alerts.
6. Deliver an intuitive geospatial map and contextual real-estate query assistant.

---

## 4. Technology Stack & Modules

| Subsystem | Technologies Used | Key Responsibilities |
|---|---|---|
| **Frontend Client** | React 18, Vite, Tailwind CSS, Lucide Icons | Responsive UI, state management, interactive search, side-by-side comparison, dashboard views |
| **Backend Gateway** | Node.js, Express.js, CORS, Morgan | REST API endpoints, JWT authentication, role verification, input sanitization |
| **Database** | MongoDB / Mongoose | Schema-enforced persistence for Users, Properties, Inquiries, Favorites, and Predictions |
| **ML Engine** | Python 3, Pandas, Scikit-Learn, Joblib | Data preprocessing, feature engineering, regression training, model serialization |
| **ML API** | FastAPI, Uvicorn, Pydantic | High-throughput asynchronous prediction endpoint (`POST /predict`) |

---

## 5. Machine Learning Empirical Results

The model training pipeline evaluated three regression architectures across 1,500 property listings using an 80/20 train/test split:

| Model Architecture | Mean Absolute Error (MAE) | Root Mean Squared Error (RMSE) | R² Score |
|---|---|---|---|
| **Linear Regression** | ₹12,12,032.05 | ₹17,06,737.94 | 0.9038 |
| **Random Forest Regressor** | ₹7,21,399.36 | ₹11,12,341.84 | 0.9591 |
| **Gradient Boosting Regressor (Best)** | **₹6,77,650.69** | **₹9,89,682.31** | **0.9676** |

The **Gradient Boosting Regressor** yielded the highest accuracy, successfully accounting for **96.76%** of property price variation.

---

## 6. Conclusion & Future Scope
The Real Estate Hub project successfully demonstrates how modern web engineering and applied machine learning can resolve real-world inefficiencies in regional real-estate markets. By combining verified listings, explainable valuation models, and automated anomaly detection, the platform protects consumers and streamlines property discovery.

**Future Scope**:
- Integration with government land registry APIs (e.g. Maharashtra IGR portal) for title deed cross-verification.
- 3D virtual property tours and WebGL floor plans.
- Integration of satellite geospatial imagery to evaluate neighborhood green coverage and road proximity.
