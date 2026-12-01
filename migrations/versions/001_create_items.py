from alembic import op
import sqlalchemy as sa

revision = "001_create_items"
down_revision = None
branch_labels = None
depends_on = None

def upgrade():
    op.create_table(
        "items",
        sa.Column(
            "id",
            sa.Integer(),
            primary_key=True
        ),
        sa.Column(
            "name",
            sa.String(255),
            nullable=False
        ),
        sa.Column(
            "description",
            sa.String(1000),
            nullable=True
        ),
    )

def downgrade():
    op.drop_table("items")