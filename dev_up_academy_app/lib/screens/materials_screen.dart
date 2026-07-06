import 'package:flutter/material.dart';
import '../services/api_service.dart';

class MaterialsScreen extends StatefulWidget {
  const MaterialsScreen({super.key});

  @override
  State<MaterialsScreen> createState() => _MaterialsScreenState();
}

class _MaterialsScreenState extends State<MaterialsScreen> {
  List<dynamic> _materials = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final resp = await ApiService.get('/student/materials');
      setState(() {
        _materials = resp['data'] ?? [];
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text(e.toString())));
      setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('المواد')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: _materials.length,
              itemBuilder: (context, i) {
                final m = _materials[i];
                return ListTile(
                  leading: const Icon(
                    Icons.insert_drive_file,
                    color: Colors.deepPurple,
                  ),
                  title: Text(m['title'] ?? m['file_name'] ?? 'مادة'),
                  subtitle: Text(m['description'] ?? ''),
                  onTap: () {
                    // TODO: implement download/preview
                  },
                );
              },
            ),
    );
  }
}
