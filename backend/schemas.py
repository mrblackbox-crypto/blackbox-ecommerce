# schemas.py

from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime


# =========================================================
# ================= USER SCHEMAS ==========================
# =========================================================

class UserBase(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = "user"


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None
    role: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str
    created_at: datetime

    model_config = {
        "from_attributes": True
    }


# =========================================================
# ================= PRODUCT SCHEMAS =======================
# =========================================================

class ProductBase(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None
    category: Optional[str] = None
    stock: Optional[int] = 0


class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    image_url: Optional[str] = None
    category: Optional[str] = None
    stock: Optional[int] = 0


class ProductUpdate(ProductBase):
    pass


class ProductResponse(BaseModel):
    id: int
    name: str
    description: str
    price: float
    image_url: Optional[str]
    category: Optional[str]
    stock: int
    created_at: datetime

    model_config = {
        "from_attributes": True
    }


# =========================================================
# ================= CART SCHEMAS ==========================
# =========================================================

class CartProduct(BaseModel):
    id: int
    name: str
    price: float
    image_url: Optional[str] = None

    model_config = {
        "from_attributes": True
    }


class CartCreate(BaseModel):
    product_id: int
    quantity: int


class CartUpdate(BaseModel):
    quantity: int


class CartResponse(BaseModel):
    id: int
    quantity: int
    product: CartProduct

    model_config = {
        "from_attributes": True
    }


# =========================================================
# ================= ORDER ITEM SCHEMAS ====================
# =========================================================

class OrderItemProduct(BaseModel):
    id: int
    name: str
    price: float
    image_url: Optional[str] = None

    model_config = {
        "from_attributes": True
    }


class OrderItemResponse(BaseModel):
    id: int
    quantity: int
    price: float
    product: OrderItemProduct

    model_config = {
        "from_attributes": True
    }


# =========================================================
# ================= ORDER SCHEMAS =========================
# =========================================================

class OrderStatusUpdate(BaseModel):
    status: str


class OrderResponse(BaseModel):
    id: int
    user_id: int
    total_amount: float
    status: str
    created_at: datetime
    items: List[OrderItemResponse]

    model_config = {
        "from_attributes": True
    }