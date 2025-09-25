public class ReportService extends Exception {

	private ContractRepository contractRepository;
	private MedicalServiceService medicalServiceService;
	private ContractService contractService;

	public void exportContractPdf() {
		// TODO - implement ReportService.exportContractPdf
		throw new UnsupportedOperationException();
	}

	public void exportContractWord() {
		// TODO - implement ReportService.exportContractWord
		throw new UnsupportedOperationException();
	}

	/**
	 * 
	 * @param dateFrom
	 * @param dateTo
	 * @param price
	 * @param userid
	 * @param status
	 */
	public void generateStatisticsContracts(LocalDateTime dateFrom, LocalDateTime dateTo, double price, long userid, Status status) {
		// TODO - implement ReportService.generateStatisticsContracts
		throw new UnsupportedOperationException();
	}

	/**
	 * 
	 * @param dateFrom
	 * @param dateTo
	 * @param price
	 * @param userid
	 * @param status
	 */
	public void generateStatisticsMedicalServices(LocalDateTime dateFrom, LocalDateTime dateTo, double price, long userid, Status status) {
		// TODO - implement ReportService.generateStatisticsMedicalServices
		throw new UnsupportedOperationException();
	}

}