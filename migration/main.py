import os
import sys

from sqlalchemy import create_engine, text

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg://postgres:postgres@localhost:5432/items"
)

def main():
    print("Starting database migration...")

    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True
    )

    with engine.begin() as connection:
        connection.execute(
            text(
                """
                CREATE TABLE IF NOT EXISTS items (
                    id SERIAL PRIMARY KEY,
                    name VARCHAR(255) NOT NULL
                )
                """
            )
        )

    print("Database migration completed successfully.")

if __name__ == "__main__":
    main()