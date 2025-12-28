public interface ContractRepository extends JpaRepository, BaseReposiory {

	/**
	 * 
	 * @param Contract
	 */
	void addContract(Model Contract);

	/**
	 * 
	 * @param id
	 */
	void updateContract(long id);

	/**
	 * 
	 * @param id
	 */
	void deleteContract(long id);

	/**
	 * 
	 * @param id
	 * @param contractDate
	 * @param status
	 */
	void getContract(long id, LocalDateTime contractDate, Status status);

	list getAllContract();

}