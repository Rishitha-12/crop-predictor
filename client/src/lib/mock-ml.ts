
// This simulates the backend ML logic for the prototype
export interface PredictionInput {
  rainfall: number;
  temperature: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  crop: string;
  region: string;
}

export interface PredictionResult {
  yield: number; // in tons/hectare
  confidence: number;
  factors: { name: string; impact: number; direction: 'positive' | 'negative' }[];
  explanation: string;
}

export interface ModelMetrics {
  mae: number;
  rmse: number;
  r2: number;
  featureImportance: { name: string; value: number }[];
}

// Mock database of crop types
export const CROP_TYPES = [
  "Rice", "Maize", "Chickpea", "Kidneybeans", "Pigeonpeas", 
  "Mothbeans", "Mungbean", "Blackgram", "Lentil", "Pomegranate", 
  "Banana", "Mango", "Grapes", "Watermelon", "Muskmelon", 
  "Apple", "Orange", "Papaya", "Coconut", "Cotton", "Jute", "Coffee"
];

export const REGIONS = [
  "North Plains", "Central Plateau", "Coastal Belt", "Eastern Hills", "Southern Delta"
];

// Simulate processing delay
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Model Inference
export const predictYield = async (input: PredictionInput): Promise<PredictionResult> => {
  await delay(1500); // Simulate API latency

  // Simple heuristic logic to generate realistic-looking numbers
  // This is NOT a real model, just a visual simulation
  const baseYield = 4.0; // tons/hectare
  let modifier = 0;

  // Simulate feature impact
  if (input.rainfall > 1000) modifier += 0.5;
  if (input.temperature > 25 && input.temperature < 35) modifier += 0.3;
  if (input.nitrogen > 80) modifier += 0.4;
  
  const estimatedYield = Math.max(0.5, baseYield + modifier + (Math.random() * 1.0 - 0.5));
  
  return {
    yield: Number(estimatedYield.toFixed(2)),
    confidence: 0.85 + (Math.random() * 0.1),
    factors: [
      { name: "Rainfall", impact: 0.35, direction: input.rainfall > 800 ? 'positive' : 'negative' },
      { name: "Nitrogen", impact: 0.25, direction: input.nitrogen > 60 ? 'positive' : 'negative' },
      { name: "Temperature", impact: 0.15, direction: 'positive' }
    ],
    explanation: `Based on the high nitrogen levels (${input.nitrogen} kg/ha) and optimal temperature range, the model predicts a strong yield. Rainfall inputs are within the expected bounds for ${input.crop}.`
  };
};

// Mock Metrics Data
export const getModelMetrics = async (): Promise<ModelMetrics> => {
  await delay(800);
  return {
    mae: 0.45,
    rmse: 0.62,
    r2: 0.89,
    featureImportance: [
      { name: "Rainfall", value: 0.32 },
      { name: "Nitrogen", value: 0.28 },
      { name: "Temperature", value: 0.15 },
      { name: "Phosphorus", value: 0.12 },
      { name: "Soil pH", value: 0.08 },
      { name: "Potassium", value: 0.05 },
    ]
  };
};
