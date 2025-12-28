class MedicalService {
  final String name;
  final String description;
  final double price;
  final String? imageUrl;

  MedicalService({required this.name, required this.description, required this.price, this.imageUrl});

  factory MedicalService.fromJson(Map<String, dynamic> json) {
    return MedicalService(
      name: json['name'],
      description: json['description'],
      price: json['price'].toDouble(),
      imageUrl: json['imageUrl'],
    );
  }
}
