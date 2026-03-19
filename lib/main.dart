import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:tinymaze/core/services/storage_service.dart';
import 'package:tinymaze/core/theme/app_theme.dart';
import 'package:tinymaze/features/home/home_screen.dart';
import 'package:tinymaze/features/home/home_view_model.dart';
import 'package:tinymaze/features/settings/settings_view_model.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await StorageService.init();

  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => SettingsViewModel()),
        ChangeNotifierProvider(create: (_) => HomeViewModel()),
      ],
      child: const TinyMazeApp(),
    ),
  );
}

class TinyMazeApp extends StatelessWidget {
  const TinyMazeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<SettingsViewModel>(
      builder: (context, settings, _) {
        return MaterialApp(
          title: 'TinyMaze',
          debugShowCheckedModeBanner: false,
          theme: AppTheme.lightTheme,
          darkTheme: AppTheme.darkTheme,
          themeMode: settings.isDarkMode ? ThemeMode.dark : ThemeMode.light,
          home: const HomeScreen(),
        );
      },
    );
  }
}
