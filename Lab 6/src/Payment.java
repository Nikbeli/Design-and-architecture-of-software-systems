public class Payment {

	private long id;
	private double amount;
	private Contract contract;
	private PaymentMethodStatus paymentMethod;
	private PaymentStatus paymentStatus;
	private byte[] receiptFile;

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

}