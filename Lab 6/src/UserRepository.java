public interface UserRepository extends JpaRepository, BaseReposiory {

	/**
	 * 
	 * @param id
	 * @param email
	 * @param phoneNumber
	 * @param password
	 */
	void saveUser(long id, String email, String phoneNumber, String password);

	/**
	 * 
	 * @param id
	 */
	void updateUser(long id);

	/**
	 * 
	 * @param id
	 */
	void deleteUser(long id);

	/**
	 * 
	 * @param id
	 * @param fullName
	 * @param email
	 */
	void findByUserAuth(long id, String fullName, String email);

	list getAllUser();

	/**
	 * 
	 * @param id
	 */
	void getUser(long id);

}