# main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models

# Routers
from routes import auth_routes
from routes import product_routes
from routes import cart_routes
from routes import order_routes


app = FastAPI(
    title="Ecommerce API",
    version="1.0.0",
    description="Simple Ecommerce Backend built with FastAPI 🚀"
)

# ✅ CORS FIX FOR VITE (port 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

# ✅ ADD PREFIXES HERE (VERY IMPORTANT)
app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(product_routes.router, prefix="/products")
app.include_router(cart_routes.router, prefix="/cart", tags=["Cart"])       
app.include_router(order_routes.router, prefix="/orders", tags=["Orders"])

@app.get("/", tags=["Root"])
def root():
    return {"message": "Ecommerce API Running 🚀"}