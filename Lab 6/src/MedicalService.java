public class MedicalService {

	private long id;
	private String nameMedicalService;
	private String description;
	private double price;
	private Category category;

	/**
	 * 
	 * @param id
	 */
	public String getNameMedicalService(long id) {
		return this.nameMedicalService;
	}

	/**
	 * 
	 * @param nameMedicalService
	 */
	public void setNameMedicalService(String nameMedicalService) {
		this.nameMedicalService = nameMedicalService;
	}

	/**
	 * 
	 * @param id
	 */
	public String getDescription(long id) {
		return this.description;
	}

	/**
	 * 
	 * @param description
	 */
	public void setDescription(String description) {
		this.description = description;
	}

	/**
	 * 
	 * @param id
	 */
	public double getPrice(long id) {
		return this.price;
	}

	/**
	 * 
	 * @param price
	 */
	public void setPrice(double price) {
		this.price = price;
	}

}