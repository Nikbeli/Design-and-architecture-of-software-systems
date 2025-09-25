public abstract class PaymentMethod {

	private double amount;
	private LocalDateTime paymentDate;

	public double getAmount() {
		return this.amount;
	}

	/**
	 * 
	 * @param amount
	 */
	public void setAmount(double amount) {
		this.amount = amount;
	}

	public String getPaymentDate() {
		// TODO - implement PaymentMethod.getPaymentDate
		throw new UnsupportedOperationException();
	}

	/**
	 * 
	 * @param paymentDate
	 */
	public void setPaymentDate(LocalDateTime paymentDate) {
		this.paymentDate = paymentDate;
	}

}