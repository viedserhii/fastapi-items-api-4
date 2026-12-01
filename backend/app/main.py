from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from .database import get_db
from .models import Item

app = FastAPI(
    title="Items API",
    version="1.0.0"
)

class ItemCreate(BaseModel):
    name: str

class ItemResponse(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True

@app.get("/api/health")
def health():
    return {
        "status": "ok"
    }

@app.get("/api/items", response_model=list[ItemResponse])
def get_items(db: Session = Depends(get_db)):
    result = db.execute(
        select(Item).order_by(Item.id)
    )

    return result.scalars().all()

@app.post("/api/items", response_model=ItemResponse)
def create_item(
    item: ItemCreate,
    db: Session = Depends(get_db)
):
    new_item = Item(
        name=item.name
    )

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item

@app.delete("/api/items/{item_id}")
def delete_item(
    item_id: int,
    db: Session = Depends(get_db)
):
    item = db.get(Item, item_id)

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found"
        )

    db.delete(item)
    db.commit()

    return {
        "message": "Item deleted"
    }