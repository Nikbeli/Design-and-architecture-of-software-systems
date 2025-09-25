public class Contract {

	private long id;
	private LocalDateTime contractDate;
	private double totalPrice;
	private LocalDateTime paymentDeadline;
	private MedicalService medicalService;
	private long userid;
	private Status status;

	public String getContractDate() {
		// TODO - implement Contract.getContractDate
		throw new UnsupportedOperationException();
	}

	/**
	 * 
	 * @param contractDate
	 */
	public void setContractDate(LocalDateTime contractDate) {
		this.contractDate = contractDate;
	}

	/**
	 * 
	 * @param id
	 */
	public void getTotalPrice(long id) {
		// TODO - implement Contract.getTotalPrice
		throw new UnsupportedOperationException();
	}

	/**
	 * 
	 * @param totalPrice
	 */
	public void setTotalPrice(double totalPrice) {
		this.totalPrice = totalPrice;
	}

	public Status getStatus() {
		return this.status;
	}

	/**
	 * 
	 * @param status
	 */
	public void setStatus(Status status) {
		this.status = status;
	}

}