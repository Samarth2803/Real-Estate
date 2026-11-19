import csv
import random
import os

# Deterministic random seed for reproducibility
random.seed(42)

CITIES = {
    'Kolhapur': {
        'Rajarampuri': {'base_rate': 4850, 'var': 400},
        'Tarabai Park': {'base_rate': 5900, 'var': 500},
        'Shahupuri': {'base_rate': 6300, 'var': 600},
        'Nagala Park': {'base_rate': 5400, 'var': 450},
        'Kasba Bawada': {'base_rate': 3800, 'var': 350},
        'Ruikar Colony': {'base_rate': 4400, 'var': 400},
        'Kalamba': {'base_rate': 3400, 'var': 300},
        'New Shahupuri': {'base_rate': 5100, 'var': 400},
    },
    'Pune': {
        'Kothrud': {'base_rate': 9200, 'var': 800},
        'Baner': {'base_rate': 8600, 'var': 700},
        'Wakad': {'base_rate': 7800, 'var': 600},
        'Hinjewadi': {'base_rate': 7200, 'var': 550},
    },
    'Sangli': {
        'Vishrambag': {'base_rate': 4100, 'var': 350},
        'Gaonbhag': {'base_rate': 3700, 'var': 300},
    },
    'Satara': {
        'Camp': {'base_rate': 3900, 'var': 300},
        'Sadar Bazar': {'base_rate': 3600, 'var': 250},
    }
}

PROPERTY_TYPES = {
    'Flat / Apartment': 1.0,
    'Bungalow / Villa': 1.25,
    'Row House': 1.12,
    'Commercial Space': 1.60,
    'Residential Plot': 0.65,
}

FURNISHING_LEVELS = {
    'Unfurnished': 0.96,
    'Semi-Furnished': 1.04,
    'Fully Furnished': 1.12,
}

AGES = {
    'New (0-1 yrs)': 1.06,
    '1-3 years': 1.02,
    '3-5 years': 0.98,
    '5-10 years': 0.92,
    '10+ years': 0.84,
}

def generate_dataset(num_records=1500, output_path="dataset/properties_dataset.csv"):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    rows = []
    headers = [
        'city', 'locality', 'property_type', 'area_sqft', 
        'bhk', 'bathrooms', 'property_age', 'furnishing', 
        'parking', 'price_inr', 'price_per_sqft'
    ]

    for _ in range(num_records):
        # 65% weight on Kolhapur as primary demo city
        city = 'Kolhapur' if random.random() < 0.65 else random.choice(list(CITIES.keys()))
        locality = random.choice(list(CITIES[city].keys()))
        prop_type = random.choice(list(PROPERTY_TYPES.keys()))
        
        if prop_type == 'Residential Plot':
            area = random.randint(1200, 3500)
            bhk = 'Plot'
            baths = 0
            furn = 'Unfurnished'
            age = 'New (0-1 yrs)'
            parking = 'Roadside'
        elif prop_type == 'Commercial Space':
            area = random.randint(400, 1800)
            bhk = 'Commercial'
            baths = 1
            furn = random.choice(['Unfurnished', 'Semi-Furnished'])
            age = random.choice(list(AGES.keys()))
            parking = 'Customer Parking'
        elif prop_type == 'Bungalow / Villa':
            area = random.randint(1800, 3800)
            bhk = random.choice(['3 BHK', '4 BHK', '5+ BHK'])
            baths = int(bhk[0]) if bhk[0].isdigit() else 4
            furn = random.choice(list(FURNISHING_LEVELS.keys()))
            age = random.choice(list(AGES.keys()))
            parking = '2 Covered'
        else:
            # Flats & Row Houses
            bhk = random.choice(['1 BHK', '2 BHK', '3 BHK'])
            if bhk == '1 BHK':
                area = random.randint(520, 680)
                baths = 1
            elif bhk == '2 BHK':
                area = random.randint(850, 1150)
                baths = 2
            else:
                area = random.randint(1250, 1650)
                baths = 3
            furn = random.choice(list(FURNISHING_LEVELS.keys()))
            age = random.choice(list(AGES.keys()))
            parking = random.choice(['1 Covered', 'Open Parking'])

        loc_data = CITIES[city][locality]
        base_rate = loc_data['base_rate'] + random.randint(-loc_data['var'], loc_data['var'])
        type_mult = PROPERTY_TYPES[prop_type]
        furn_mult = FURNISHING_LEVELS[furn]
        age_mult = AGES[age]
        
        # Calculate fair market price with small realistic market variation (±4%)
        noise = random.uniform(0.96, 1.04)
        calculated_rate = round(base_rate * type_mult * furn_mult * age_mult * noise)
        total_price = calculated_rate * area

        # Round price to nearest 5000 for realistic market pricing
        total_price = round(total_price / 5000) * 5000
        actual_price_per_sqft = round(total_price / area)

        rows.append([
            city, locality, prop_type, area, bhk, baths, age, furn, parking, total_price, actual_price_per_sqft
        ])

    with open(output_path, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)

    print(f"Generated {len(rows)} property records saved to {output_path}")

if __name__ == '__main__':
    generate_dataset()
