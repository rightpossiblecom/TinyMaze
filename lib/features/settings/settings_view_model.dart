import 'package:flutter/material.dart';
import '../../core/services/storage_service.dart';

class SettingsViewModel extends ChangeNotifier {
  bool _isDarkMode = StorageService.isDarkMode();
  bool get isDarkMode => _isDarkMode;

  Future<void> toggleDarkMode(bool value) async {
    _isDarkMode = value;
    await StorageService.setDarkMode(value);
    notifyListeners();
  }

  Future<void> clearAppData() async {
    await StorageService.clearAll();
    _isDarkMode = false;
    notifyListeners();
  }
}
