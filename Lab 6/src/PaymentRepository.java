public interface PaymentRepository extends JpaRepository, BaseReposiory {

	void addPayment();

	/**
	 * 
	 * @param receipt
	 */
	void uploadReceipt(File receipt);

	void getPayments();

}