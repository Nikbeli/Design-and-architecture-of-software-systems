public abstract interface BaseReposiory<parameter1 extends T, parameter2 extends ID> extends JpaRepository {

	/**
	 * 
	 * @param T
	 */
	void save(entity T);

	/**
	 * 
	 * @param id
	 */
	void findById(ID id);

	List<entity> findAll();

}