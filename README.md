# Crop Predictor – Full Stack Web Application

##  Overview
Crop Predictor is an end-to-end web application that recommends the most suitable crop based on soil nutrients and environmental conditions. Users enter values such as Nitrogen, Phosphorus, Potassium, temperature, humidity, pH, and rainfall, and the system returns a predicted crop using a machine learning model.

##  Features
- Simple and user-friendly web interface  
- REST API backend for prediction  
- Machine learning–based crop recommendation  
- Real-time results display  
- Clean separation of frontend and backend  

##  Tech Stack
- **Frontend:** HTML, CSS, JavaScript  
- **Backend:** Node.js / Express (or Python Flask – based on implementation)  
- **Database:** PostgreSQL (optional, for future user history)  
- **ML / Logic:** Prediction service (mock ML / API-based)  

> Note: The system is designed to be platform-independent and can run locally or on any cloud hosting service.

##  API Endpoints
| Method | Endpoint   | Description                |
|--------|------------|----------------------------|
| POST   | /predict   | Returns predicted crop     |
| GET    | /health    | Service health check       |

**Sample Request (JSON):**
```json
{
  "nitrogen": 90,
  "phosphorus": 42,
  "potassium": 43,
  "temperature": 20,
  "humidity": 80,
  "ph": 6.5,
  "rainfall": 200
}
