import os
import json
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib

def train_and_evaluate():
    dataset_path = os.path.join(os.path.dirname(__file__), "..", "dataset", "properties_dataset.csv")
    models_dir = os.path.join(os.path.dirname(__file__), "models")
    os.makedirs(models_dir, exist_ok=True)

    print(f"Loading property dataset from {dataset_path}...")
    df = pd.read_csv(dataset_path)

    features = ['city', 'locality', 'property_type', 'area_sqft', 'bhk', 'bathrooms', 'property_age', 'furnishing']
    target = 'price_inr'

    X = df[features]
    y = df[target]

    # 80/20 train/test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    categorical_features = ['city', 'locality', 'property_type', 'bhk', 'property_age', 'furnishing']
    numerical_features = ['area_sqft', 'bathrooms']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numerical_features),
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), categorical_features)
        ]
    )

    models = {
        'Linear Regression': LinearRegression(),
        'Random Forest Regressor': RandomForestRegressor(n_estimators=100, random_state=42),
        'Gradient Boosting Regressor': GradientBoostingRegressor(n_estimators=100, random_state=42)
    }

    results = {}
    best_model_name = None
    best_r2 = -1.0
    best_pipeline = None

    print("\n--- MODEL TRAINING & EVALUATION REPORT ---")

    for name, model in models.items():
        pipeline = Pipeline([
            ('preprocessor', preprocessor),
            ('regressor', model)
        ])

        pipeline.fit(X_train, y_train)
        y_pred = pipeline.predict(X_test)

        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        r2 = r2_score(y_test, y_pred)

        results[name] = {
            'MAE': round(float(mae), 2),
            'RMSE': round(float(rmse), 2),
            'R2_Score': round(float(r2), 4)
        }

        print(f"\nModel: {name}")
        print(f"  * MAE:      INR {mae:,.2f}")
        print(f"  * RMSE:     INR {rmse:,.2f}")
        print(f"  * R2 Score: {r2:.4f}")

        if r2 > best_r2:
            best_r2 = r2
            best_model_name = name
            best_pipeline = pipeline

    print(f"\n==========================================")
    print(f"Best Performing Model: {best_model_name} (R2 = {best_r2:.4f})")
    print(f"==========================================")

    # Save best model pipeline
    model_save_path = os.path.join(models_dir, "property_price_model.joblib")
    joblib.dump(best_pipeline, model_save_path)
    print(f"Saved best model pipeline to {model_save_path}")

    # Save metrics JSON for API and viva reference
    metrics_path = os.path.join(models_dir, "model_metrics.json")
    with open(metrics_path, 'w', encoding='utf-8') as f:
        json.dump({
            'best_model': best_model_name,
            'evaluation_results': results,
            'features_used': features,
            'dataset_size': len(df),
            'train_size': len(X_train),
            'test_size': len(X_test)
        }, f, indent=2)
    print(f"Saved evaluation metrics to {metrics_path}")

if __name__ == '__main__':
    train_and_evaluate()
