-- CARTS
CREATE TABLE carts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE RESTRICT,

    is_demo BOOLEAN NOT NULL DEFAULT FALSE,

    status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (
            status IN ('active', 'converted', 'abandoned')
        ),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_carts_user_status
    ON carts(user_id, status);


-- CART ITEMS
CREATE TABLE cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    cart_id UUID NOT NULL
        REFERENCES carts(id) ON DELETE CASCADE,

    product_id UUID NOT NULL
        REFERENCES products(id) ON DELETE RESTRICT,

    variant_id UUID
        REFERENCES product_variants(id) ON DELETE RESTRICT,

    quantity INTEGER NOT NULL
        CHECK (quantity > 0 AND quantity <= 10000),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_cart_items_cart
    ON cart_items(cart_id);

CREATE INDEX idx_cart_items_product
    ON cart_items(product_id);

CREATE UNIQUE INDEX idx_cart_items_unique_product
    ON cart_items(cart_id, product_id, COALESCE(variant_id, '00000000-0000-0000-0000-000000000000'::UUID));


-- ORDERS
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_number VARCHAR(50) NOT NULL UNIQUE,

    customer_id UUID NOT NULL
        REFERENCES users(id) ON DELETE RESTRICT,

    status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'confirmed',
                'processing',
                'shipped',
                'delivered',
                'cancelled',
                'returned'
            )
        ),

    payment_status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (
            payment_status IN (
                'pending',
                'paid',
                'failed',
                'refunded'
            )
        ),

    subtotal_dirams BIGINT NOT NULL
        CHECK (subtotal_dirams >= 0),

    delivery_fee_dirams BIGINT NOT NULL DEFAULT 0
        CHECK (delivery_fee_dirams IN (0, 1500)),

    total_dirams BIGINT NOT NULL
        CHECK (total_dirams >= 0),

    is_demo BOOLEAN NOT NULL DEFAULT FALSE,

    delivery_address TEXT NOT NULL,

    customer_phone VARCHAR(30) NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        total_dirams = subtotal_dirams + delivery_fee_dirams
    )
);

CREATE INDEX idx_orders_customer
    ON orders(customer_id);

CREATE INDEX idx_orders_status
    ON orders(status);

CREATE INDEX idx_orders_payment_status
    ON orders(payment_status);

CREATE INDEX idx_orders_created_at
    ON orders(created_at);


-- ORDER ITEMS
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID NOT NULL
        REFERENCES orders(id) ON DELETE RESTRICT,

    seller_id UUID
        REFERENCES sellers(id) ON DELETE RESTRICT,

    product_id UUID NOT NULL
        REFERENCES products(id) ON DELETE RESTRICT,

    variant_id UUID
        REFERENCES product_variants(id) ON DELETE RESTRICT,

    product_name_snapshot VARCHAR(200) NOT NULL,

    seller_name_snapshot VARCHAR(150),

    unit_price_dirams BIGINT NOT NULL
        CHECK (unit_price_dirams >= 0),

    quantity INTEGER NOT NULL
        CHECK (quantity > 0),

    line_total_dirams BIGINT NOT NULL
        CHECK (line_total_dirams >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        line_total_dirams = unit_price_dirams * quantity
    )
);

CREATE INDEX idx_order_items_order
    ON order_items(order_id);

CREATE INDEX idx_order_items_seller
    ON order_items(seller_id);

CREATE INDEX idx_order_items_product
    ON order_items(product_id);


-- SELLER ORDER GROUPS
CREATE TABLE seller_order_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID NOT NULL
        REFERENCES orders(id) ON DELETE RESTRICT,

    seller_id UUID NOT NULL
        REFERENCES sellers(id) ON DELETE RESTRICT,

    status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'confirmed',
                'processing',
                'shipped',
                'delivered',
                'cancelled'
            )
        ),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (order_id, seller_id)
);

CREATE INDEX idx_seller_order_groups_seller
    ON seller_order_groups(seller_id, status);


-- PAYMENTS
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID NOT NULL
        REFERENCES orders(id) ON DELETE RESTRICT,

    method VARCHAR(30) NOT NULL DEFAULT 'cash_on_delivery'
        CHECK (method = 'cash_on_delivery'),

    amount_dirams BIGINT NOT NULL
        CHECK (amount_dirams >= 0),

    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'paid',
                'failed',
                'cancelled',
                'refunded'
            )
        ),

    external_reference VARCHAR(255),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payments_order
    ON payments(order_id);

CREATE INDEX idx_payments_status
    ON payments(status);


-- DELIVERIES
CREATE TABLE deliveries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID NOT NULL UNIQUE
        REFERENCES orders(id) ON DELETE RESTRICT,

    delivery_type VARCHAR(20) NOT NULL
        CHECK (
            delivery_type IN ('standard', 'urgent')
        ),

    fee_dirams BIGINT NOT NULL
        CHECK (
            (delivery_type = 'standard' AND fee_dirams = 0)
            OR
            (delivery_type = 'urgent' AND fee_dirams = 1500)
        ),

    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'assigned',
                'picked_up',
                'in_transit',
                'delivered',
                'cancelled'
            )
        ),

    tracking_reference VARCHAR(255),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_deliveries_status
    ON deliveries(status);
