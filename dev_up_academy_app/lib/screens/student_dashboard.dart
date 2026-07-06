import 'package:dev_up_academy_app/screens/assignments_screen.dart';
import 'package:dev_up_academy_app/screens/certificates_screen.dart';
import 'package:dev_up_academy_app/screens/materials_screen.dart';
import 'package:dev_up_academy_app/screens/session_details.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/api_service.dart';
import 'login_screen.dart';

class StudentDashboard extends StatefulWidget {
  const StudentDashboard({super.key});

  @override
  State<StudentDashboard> createState() => _StudentDashboardState();
}

class _StudentDashboardState extends State<StudentDashboard> {
  Map<String, dynamic>? _data;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _fetchData();
  }

  Future<void> _fetchData() async {
    try {
      final response = await ApiService.get('/student/dashboard');
      setState(() {
        _data = response['data'];
        _isLoading = false;
      });
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text(e.toString())));
      _logout();
    }
  }

  Future<void> _logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
    if (!mounted) return;
    Navigator.of(
      context,
    ).pushReplacement(MaterialPageRoute(builder: (_) => const LoginScreen()));
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    final student = _data!['student'];
    final paymentStatus = _data!['payment_status'];
    final groups = _data!['groups'] as List;

    return Scaffold(
      appBar: AppBar(
        title: const Text('لوحة الطالب'),
        backgroundColor: Colors.deepPurple,
        foregroundColor: Colors.white,
        actions: [
          IconButton(icon: const Icon(Icons.logout), onPressed: _logout),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        drawer: Drawer(
          child: ListView(
            padding: EdgeInsets.zero,
            children: [
              const DrawerHeader(
                decoration: BoxDecoration(color: Colors.deepPurple),
                child: Text(
                  'Dev-Up',
                  style: TextStyle(color: Colors.white, fontSize: 20),
                ),
              ),
              ListTile(
                leading: const Icon(Icons.folder),
                title: const Text('المواد'),
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const MaterialsScreen()),
                ),
              ),
              ListTile(
                leading: const Icon(Icons.assignment),
                title: const Text('الواجبات'),
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const AssignmentsScreen()),
                ),
              ),
              ListTile(
                leading: const Icon(Icons.card_membership),
                title: const Text('الشهادات'),
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const CertificatesScreen()),
                ),
              ),
            ],
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Card(
              elevation: 4,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(16),
              ),
              child: Padding(
                padding: const EdgeInsets.all(20.0),
                child: Column(
                  children: [
                    const CircleAvatar(
                      radius: 40,
                      backgroundColor: Colors.deepPurple,
                      child: Icon(Icons.person, size: 40, color: Colors.white),
                    ),
                    const SizedBox(height: 16),
                    Text(
                      student['student_name'] ?? 'طالب',
                      style: const TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Chip(
                      label: Text(
                        paymentStatus == 'paid'
                            ? 'خالص مالياً'
                            : 'يوجد مستحقات',
                      ),
                      backgroundColor: paymentStatus == 'paid'
                          ? Colors.green.shade100
                          : Colors.red.shade100,
                      labelStyle: TextStyle(
                        color: paymentStatus == 'paid'
                            ? Colors.green.shade900
                            : Colors.red.shade900,
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),
            const Text(
              'الكورسات الحالية',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            ...groups
                .map(
                  (g) => Card(
                    margin: const EdgeInsets.only(bottom: 12),
                    child: ListTile(
                      leading: const Icon(Icons.book, color: Colors.deepPurple),
                      title: Text(
                        g['course'] != null
                            ? g['course']['course_name']
                            : 'غير محدد',
                      ),
                      subtitle: Text('المجموعة: ${g['group_name']}'),
                      trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => SessionDetails(
                              sessionId: g['id'] ?? g['session_id'],
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                )
                ,
            if (groups.isEmpty)
              const Center(
                child: Padding(
                  padding: EdgeInsets.all(20.0),
                  child: Text('لا يوجد كورسات حالياً'),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
