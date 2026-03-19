import 'package:hive_flutter/hive_flutter.dart';

class StorageService {
  static const String _settingsBoxName = 'settings';
  static const String _gameDataBoxName = 'game_data';

  static Future<void> init() async {
    await Hive.initFlutter();
    await Hive.openBox<String>(_settingsBoxName);
    await Hive.openBox<String>(_gameDataBoxName);
  }

  static Box<String> get settingsBox => Hive.box<String>(_settingsBoxName);
  static Box<String> get gameDataBox => Hive.box<String>(_gameDataBoxName);

  // Settings helpers
  static bool isDarkMode() => settingsBox.get('dark_mode') == 'true';
  static Future<void> setDarkMode(bool value) => settingsBox.put('dark_mode', value.toString());

  // Game data helpers
  static int currentLevel() => int.parse(gameDataBox.get('current_level', defaultValue: '1')!);
  static Future<void> setLevel(int level) => gameDataBox.put('current_level', level.toString());
  
  static int maxLevelReached() => int.parse(gameDataBox.get('max_level', defaultValue: '1')!);
  static Future<void> updateMaxLevel(int level) {
    if (level > maxLevelReached()) {
      return gameDataBox.put('max_level', level.toString());
    }
    return Future.value();
  }

  static Future<void> clearAll() async {
    await settingsBox.clear();
    await gameDataBox.clear();
  }
}
