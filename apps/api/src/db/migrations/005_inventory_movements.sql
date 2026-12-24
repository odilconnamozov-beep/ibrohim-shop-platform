-- INVENTORY MOVEMENTS
-- Records stock changes for product variants.
-- This migration does not automatically change stock quantities.

CREATE TABLE inventory_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    variant_id UUID NOT NULL
        REFERENCES product_variants(id) ON DELETE RESTRICT,

    order_item_id UUID
        REFERENCES order_items(id) ON DELETE RESTRICT,

    movement_type VARCHAR(30) NOT NULL
        CHECK (
            movement_type IN (
                'restock',
                'sale',
                'adjustment',
                'order_cancelled'
            )
        ),

    quantity_change INTEGER NOT NULL
        CHECK (quantity_change <> 0),

    reason TEXT,

    is_demo BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inventory_movements_variant
    ON inventory_movements(variant_id);

CREATE INDEX idx_inventory_movements_order_item
    ON inventory_movements(order_item_id);

CREATE INDEX idx_inventory_movements_type
    ON inventory_movements(movement_type);

CREATE INDEX idx_inventory_movements_created
    ON inventory_movements(created_at);

CREATE INDEX idx_inventory_movements_demo
    ON inventory_movements(is_demo);


-- BUSINESS RULES
-- Stock quantities are stored in product_variants.
-- Every recorded movement has a non-zero quantity change.
-- Demo movements must be separated from real inventory reports.
-- Stock updates will be implemented in the backend transaction logic.
