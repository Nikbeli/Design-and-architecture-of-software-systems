public class User {

	private long id;
	private String email;
	private String phoneNumber;
	private String password;
	private String fullName;
	private String gender;
	private String birthDate;
	private String residenceCity;
	private String passportNumber;
	private LocalDateTime passportDate;
	private String insurancePolicyNumber;
	private String role;

	public String getRole() {
		return this.role;
	}

	/**
	 * 
	 * @param role
	 */
	public void setRole(String role) {
		this.role = role;
	}

	public String getEmail() {
		return this.email;
	}

	/**
	 * 
	 * @param email
	 */
	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhoneNumber() {
		return this.phoneNumber;
	}

	/**
	 * 
	 * @param phoneNumber
	 */
	public void setPhoneNumber(String phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	/**
	 * 
	 * @param id
	 */
	public String getGender(long id) {
		return this.gender;
	}

	/**
	 * 
	 * @param gender
	 */
	public void setGender(String gender) {
		this.gender = gender;
	}

	/**
	 * 
	 * @param id
	 */
	public String getPassword(long id) {
		return this.password;
	}

	/**
	 * 
	 * @param password
	 */
	public void setPassword(String password) {
		this.password = password;
	}

	/**
	 * 
	 * @param email
	 */
	public String getPassportNumber(String email) {
		return this.passportNumber;
	}

	/**
	 * 
	 * @param passportNumber
	 */
	public void setPassportNumber(String passportNumber) {
		this.passportNumber = passportNumber;
	}

	/**
	 * 
	 * @param passportDate
	 */
	public String getPassportDate(LocalDateTime passportDate) {
		// TODO - implement User.getPassportDate
		throw new UnsupportedOperationException();
	}

	/**
	 * 
	 * @param passportDate
	 */
	public void setPassportDate(LocalDateTime passportDate) {
		this.passportDate = passportDate;
	}

	/**
	 * 
	 * @param insurancePolicyNumber
	 */
	public void setInsurancePolicyNumber(String insurancePolicyNumber) {
		this.insurancePolicyNumber = insurancePolicyNumber;
	}

	public String getInsurancePolicyNumber() {
		return this.insurancePolicyNumber;
	}

	/**
	 * 
	 * @param id
	 * @param email
	 */
	public String getFullName(long id, String email) {
		return this.fullName;
	}

	/**
	 * 
	 * @param fullName
	 */
	public void setFullName(String fullName) {
		this.fullName = fullName;
	}

}