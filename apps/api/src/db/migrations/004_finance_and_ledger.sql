-- FINANCIAL LEDGER
-- All amounts are stored in integer dirams.
-- Ledger records are immutable.

CREATE TABLE financial_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID
        REFERENCES orders(id) ON DELETE RESTRICT,

    seller_id UUID
        REFERENCES sellers(id) ON DELETE RESTRICT,

    entry_type VARCHAR(40) NOT NULL
        CHECK (
            entry_type IN (
                'seller_sale',
                'seller_payout',
                'delivery_fee',
                'delivery_expense',
                'refund',
                'adjustment',
                'cash_collected'
            )
        ),

    amount_dirams BIGINT NOT NULL
        CHECK (amount_dirams >= 0),

    reference_id UUID,

    is_demo BOOLEAN NOT NULL DEFAULT FALSE,

    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        entry_type NOT IN ('seller_sale', 'seller_payout')
        OR seller_id IS NOT NULL
    )
);

CREATE INDEX idx_financial_ledger_order
    ON financial_ledger(order_id);

CREATE INDEX idx_financial_ledger_seller
    ON financial_ledger(seller_id);

CREATE INDEX idx_financial_ledger_type
    ON financial_ledger(entry_type);

CREATE INDEX idx_financial_ledger_created
    ON financial_ledger(created_at);

CREATE INDEX idx_financial_ledger_demo
    ON financial_ledger(is_demo);


-- SELLER PAYOUTS
CREATE TABLE seller_payouts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    seller_id UUID NOT NULL
        REFERENCES sellers(id) ON DELETE RESTRICT,

    amount_dirams BIGINT NOT NULL
        CHECK (amount_dirams > 0),

    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'approved',
                'paid',
                'cancelled',
                'rejected'
            )
        ),

    reference_id UUID,

    notes TEXT,

    paid_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        (status = 'paid' AND paid_at IS NOT NULL)
        OR
        (status <> 'paid' AND paid_at IS NULL)
    )
);

CREATE INDEX idx_seller_payouts_seller
    ON seller_payouts(seller_id);

CREATE INDEX idx_seller_payouts_status
    ON seller_payouts(status);

CREATE INDEX idx_seller_payouts_created
    ON seller_payouts(created_at);


-- FINANCIAL AUDIT
-- Records who performed a financial action.
CREATE TABLE financial_audit (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    actor_user_id UUID
        REFERENCES users(id) ON DELETE RESTRICT,

    action VARCHAR(100) NOT NULL,

    entity_type VARCHAR(100) NOT NULL,

    entity_id UUID,

    amount_dirams BIGINT
        CHECK (amount_dirams IS NULL OR amount_dirams >= 0),

    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_financial_audit_actor
    ON financial_audit(actor_user_id);

CREATE INDEX idx_financial_audit_entity
    ON financial_audit(entity_type, entity_id);

CREATE INDEX idx_financial_audit_created
    ON financial_audit(created_at);


-- PREVENT UPDATE AND DELETE OF LEDGER RECORDS
CREATE OR REPLACE FUNCTION prevent_financial_ledger_mutation()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION
        'Financial ledger records cannot be updated or deleted';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER financial_ledger_immutable
BEFORE UPDATE OR DELETE ON financial_ledger
FOR EACH ROW
EXECUTE FUNCTION prevent_financial_ledger_mutation();


-- BUSINESS RULES
-- IBROHIM commission: 0%.
-- IBROHIM markup: 0%.
-- Automatic discounts: disabled.
-- Seller receives 100% of product sale value.
-- Delivery is accounted for separately.
-- Demo transactions must never enter real financial reporting.
