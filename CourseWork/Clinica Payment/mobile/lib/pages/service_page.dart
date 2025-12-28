// import 'package:flutter/material.dart';
// import 'package:mobile/data/repositories/api_service.dart';
// import '../models/medical_service.dart';
//
// class ServicesPage extends StatefulWidget {
//   final String token;
//   ServicesPage({required this.token});
//
//   @override
//   _ServicesPageState createState() => _ServicesPageState();
// }
//
// class _ServicesPageState extends State<ServicesPage> {
//   late Future<List<MedicalService>> services;
//
//   @override
//   void initState() {
//     super.initState();
//     services = ApiService.getMedicalServices(widget.token);
//   }
//
//   @override
//   Widget build(BuildContext context) {
//     return Scaffold(
//       appBar: AppBar(title: Text('Медицинские услуги')),
//       body: FutureBuilder<List<MedicalService>>(
//         future: services,
//         builder: (context, snapshot) {
//           if (snapshot.connectionState == ConnectionState.waiting) return Center(child: CircularProgressIndicator());
//           if (snapshot.hasError) return Center(child: Text('Ошибка: ${snapshot.error}'));
//
//           final data = snapshot.data!;
//           return ListView.builder(
//             itemCount: data.length,
//             itemBuilder: (_, index) {
//               final service = data[index];
//               return ListTile(
//                 title: Text(service.name),
//                 subtitle: Text(service.description),
//                 trailing: Text('${service.price.toStringAsFixed(2)} ₽'),
//               );
//             },
//           );
//         },
//       ),
//     );
//   }
// }
