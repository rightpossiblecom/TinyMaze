import 'package:flutter/material.dart';
import '../../core/services/storage_service.dart';

class HomeViewModel extends ChangeNotifier {
  int _currentLevel = StorageService.currentLevel();
  int _maxLevel = StorageService.maxLevelReached();
  bool _isLoading = false;

  int get currentLevel => _currentLevel;
  int get maxLevel => _maxLevel;
  bool get isLoading => _isLoading;

  void refreshProgress() {
    _currentLevel = StorageService.currentLevel();
    _maxLevel = StorageService.maxLevelReached();
    notifyListeners();
  }

  Future<void> startLevel(int level) async {
    _isLoading = true;
    notifyListeners();
    
    // Simulate some loading if needed for smooth transitions
    await Future.delayed(const Duration(milliseconds: 300));
    
    _currentLevel = level;
    await StorageService.setLevel(level);
    
    _isLoading = false;
    notifyListeners();
  }

  Future<void> updateProgress(int level) async {
    await StorageService.updateMaxLevel(level);
    _maxLevel = StorageService.maxLevelReached();
    notifyListeners();
  }
}
