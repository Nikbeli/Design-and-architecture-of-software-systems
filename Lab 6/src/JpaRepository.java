public interface JpaRepository {

	List<entity> findAll();

	void deleteAllInBatch();

	/**
	 * 
	 * @param id
	 */
	entity deleteById(ID id);

	/**
	 * 
	 * @param id
	 */
	entity getById(ID id);

	Integer count();

	void flush();

}