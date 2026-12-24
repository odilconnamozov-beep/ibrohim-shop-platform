-- NOTIFICATIONS
-- Stores notifications for customers, sellers and platform staff.
-- Sending messages is handled by the backend.

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE RESTRICT,

    notification_type VARCHAR(50) NOT NULL
        CHECK (
            notification_type IN (
                'new_order',
                'order_confirmed',
                'order_status_changed',
                'order_cancelled',
                'payment_received',
                'new_product',
                'product_status_changed',
                'payout_status_changed',
                'system',
                'security'
            )
        ),

    title VARCHAR(200) NOT NULL,

    message TEXT NOT NULL,

    related_order_id UUID
        REFERENCES orders(id) ON DELETE RESTRICT,

    related_product_id UUID
        REFERENCES products(id) ON DELETE RESTRICT,

    is_read BOOLEAN NOT NULL DEFAULT FALSE,

    read_at TIMESTAMPTZ,

    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        (is_read = TRUE AND read_at IS NOT NULL)
        OR
        (is_read = FALSE AND read_at IS NULL)
    )
);

CREATE INDEX idx_notifications_user_created
    ON notifications(user_id, created_at DESC);

CREATE INDEX idx_notifications_user_unread
    ON notifications(user_id, is_read)
    WHERE is_read = FALSE;

CREATE INDEX idx_notifications_type
    ON notifications(notification_type);

CREATE INDEX idx_notifications_order
    ON notifications(related_order_id);

CREATE INDEX idx_notifications_product
    ON notifications(related_product_id);


-- NOTIFICATION DELIVERY LOG
-- Tracks attempts to deliver notifications through external channels.

CREATE TABLE notification_delivery_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    notification_id UUID NOT NULL
        REFERENCES notifications(id) ON DELETE RESTRICT,

    channel VARCHAR(20) NOT NULL
        CHECK (
            channel IN (
                'telegram',
                'email',
                'push'
            )
        ),

    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'sent',
                'failed'
            )
        ),

    external_reference VARCHAR(255),

    error_message TEXT,

    attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    delivered_at TIMESTAMPTZ
);

CREATE INDEX idx_notification_delivery_notification
    ON notification_delivery_logs(notification_id);

CREATE INDEX idx_notification_delivery_status
    ON notification_delivery_logs(status);

CREATE INDEX idx_notification_delivery_channel
    ON notification_delivery_logs(channel);


-- BUSINESS RULES
-- Users can access only their own notifications.
-- Sellers receive notifications related to their own products and orders.
-- Owner notifications are controlled by backend permissions.
-- Demo notifications must not be treated as real business events.
-- Actual message delivery is implemented by the backend.
