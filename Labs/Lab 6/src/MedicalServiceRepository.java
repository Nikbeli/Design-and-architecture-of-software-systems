public interface MedicalServiceRepository extends JpaRepository, BaseReposiory {

	/**
	 * 
	 * @param MedicalService
	 */
	void addMedicalService(Model MedicalService);

	/**
	 * 
	 * @param id
	 */
	void updateMedicalService(long id);

	/**
	 * 
	 * @param id
	 */
	void deleteMedicalService(long id);

	/**
	 * 
	 * @param id
	 * @param nameMedicalService
	 */
	void getMedicalService(long id, String nameMedicalService);

	list getAllMedicalService();

}