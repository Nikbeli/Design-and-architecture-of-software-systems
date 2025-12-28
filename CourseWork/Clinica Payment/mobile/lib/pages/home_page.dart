import 'package:flutter/material.dart';
import 'package:mobile/data/repositories/api_service.dart';
import 'package:mobile/models/medical_service.dart';
import 'login_page.dart';

class HomePage extends StatefulWidget {
  @override
  _HomePageState createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  List<MedicalService> services = [];
  final TextEditingController searchCtrl = TextEditingController();

  @override
  void initState() {
    super.initState();
    fetchServices();
  }

  void fetchServices({String? search}) async {
    try {
      final data = await ApiService.getMedicalServices(search: search);
      setState(() => services = data);
    } catch (e) {
      print('Ошибка при загрузке услуг: $e');
    }
  }

  void onSearch() {
    fetchServices(search: searchCtrl.text);
  }

  void onReset() {
    searchCtrl.clear(); // Очищаем поле поиска
    fetchServices(); // Загружаем полный список
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Услуги'),
        actions: [
          IconButton(
            icon: Icon(Icons.login),
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => LoginPage()),
            ),
          )
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(8.0),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: searchCtrl,
                    decoration: InputDecoration(
                      labelText: 'Поиск по названию',
                      border: OutlineInputBorder(),
                    ),
                    onSubmitted: (_) => onSearch(),
                  ),
                ),
                IconButton(
                  icon: Icon(Icons.search),
                  onPressed: onSearch,
                ),
                IconButton(
                  icon: Icon(Icons.clear), // Иконка для сброса
                  onPressed: onReset,
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: services.length,
              itemBuilder: (context, index) {
                final service = services[index];
                return ListTile(
                  title: Text(service.name),
                  subtitle: Text(service.description),
                  trailing: Text('${service.price.toStringAsFixed(2)} ₽'),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}