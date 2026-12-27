"""Simple Invoice GST Calculator (CLI Demo for CA Workshop)."""


def calculate_gst(amount: float, tax_rate: float) -> tuple[float, float]:
    """Return (tax_amount, invoice_total) for a user-supplied amount and rate."""
    if amount < 0 or tax_rate < 0:
        raise ValueError("Amount and tax rate must be non-negative.")
    tax = round(amount * (tax_rate / 100.0), 2)
    total = round(amount + tax, 2)
    return tax, total


def main() -> None:
    print("=== Invoice GST Calculator ===")
    amount = float(input("Enter invoice subtotal (₹): "))
    rate = float(input("Enter tax rate (%): "))

    tax, total = calculate_gst(amount, rate)
    print(f"\nSubtotal : ₹ {amount:,.2f}")
    print(f"Tax ({rate:g}%): ₹ {tax:,.2f}")
    print(f"Total    : ₹ {total:,.2f}")


if __name__ == "__main__":
    main()
