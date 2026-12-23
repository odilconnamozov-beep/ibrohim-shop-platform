
export type Money = number;

export const MONEY_RULES = {
  currency: "TJS",
  minorUnit: "diram",
  sellerCommissionBps: 0,
  ibrohimMarkupBps: 0,
  automaticDiscountBps: 0,
  standardDeliveryDirams: 0,
  urgentDeliveryDirams: 1500
} as const;

export interface OrderLineInput {
  unitPriceDirams: Money;
  quantity: number;
}

export interface SellerOrderLineInput extends OrderLineInput {
  sellerId: string;
}

export interface OrderCalculation {
  subtotalDirams: Money;
  deliveryDirams: Money;
  totalDirams: Money;
}

export interface SellerPayout {
  sellerId: string;
  amountDirams: Money;
}

function assertValidMoney(value: number, field: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${field} must be a non-negative safe integer`);
  }
}

function assertValidQuantity(quantity: number): void {
  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new Error("Quantity must be a positive safe integer");
  }
}

export function calculateSubtotal(
  lines: OrderLineInput[]
): Money {
  if (lines.length === 0) {
    throw new Error("Order must contain at least one item");
  }

  let subtotal = 0;

  for (const line of lines) {
    assertValidMoney(line.unitPriceDirams, "Unit price");
    assertValidQuantity(line.quantity);

    const lineTotal = line.unitPriceDirams * line.quantity;

    if (!Number.isSafeInteger(lineTotal)) {
      throw new Error("Line total exceeds safe integer range");
    }

    subtotal += lineTotal;

    if (!Number.isSafeInteger(subtotal)) {
      throw new Error("Subtotal exceeds safe integer range");
    }
  }

  return subtotal;
}

export function calculateDelivery(
  urgent: boolean
): Money {
  return urgent
    ? MONEY_RULES.urgentDeliveryDirams
    : MONEY_RULES.standardDeliveryDirams;
}

export function calculateOrderTotal(
  lines: OrderLineInput[],
  urgentDelivery = false
): OrderCalculation {
  const subtotalDirams = calculateSubtotal(lines);
  const deliveryDirams = calculateDelivery(urgentDelivery);
  const totalDirams = subtotalDirams + deliveryDirams;

  if (!Number.isSafeInteger(totalDirams)) {
    throw new Error("Order total exceeds safe integer range");
  }

  return {
    subtotalDirams,
    deliveryDirams,
    totalDirams
  };
}

export function calculateSellerPayout(
  sellerLines: OrderLineInput[]
): Money {
  return calculateSubtotal(sellerLines);
}

export function calculateSellerPayouts(
  orderLines: SellerOrderLineInput[]
): SellerPayout[] {
  const payouts = new Map<string, Money>();

  for (const line of orderLines) {
    if (
      typeof line.sellerId !== "string" ||
      line.sellerId.trim().length === 0
    ) {
      throw new Error("Seller ID is required");
    }

    const lineTotal = calculateSubtotal([line]);

    const currentAmount = payouts.get(line.sellerId) ?? 0;
    const newAmount = currentAmount + lineTotal;

    if (!Number.isSafeInteger(newAmount)) {
      throw new Error("Seller payout exceeds safe integer range");
    }

    payouts.set(line.sellerId, newAmount);
  }

  return Array.from(payouts, ([sellerId, amountDirams]) => ({
    sellerId,
    amountDirams
  }));
}
