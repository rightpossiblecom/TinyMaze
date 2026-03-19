import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:tinymaze/features/settings/settings_view_model.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    
    return Scaffold(
      backgroundColor: colorScheme.surface,
      appBar: AppBar(
        title: const Text('Settings'),
        backgroundColor: Colors.transparent,
        foregroundColor: colorScheme.onSurface,
        elevation: 0,
        centerTitle: true,
      ),
      body: Consumer<SettingsViewModel>(
        builder: (context, viewModel, child) {
          return ListView(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
            children: [
              _SectionHeader(title: 'Appearance', theme: theme),
              SwitchListTile(
                title: const Text('Dark Mode'),
                subtitle: Text(
                  'Switch between light and dark themes',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: colorScheme.onSurface.withOpacity(0.7),
                  ),
                ),
                value: viewModel.isDarkMode,
                onChanged: (value) => viewModel.toggleDarkMode(value),
                activeColor: colorScheme.primary,
                contentPadding: EdgeInsets.zero,
              ),
              
              const SizedBox(height: 24),
              _SectionHeader(title: 'General', theme: theme),
              ListTile(
                title: const Text('Privacy Policy'),
                trailing: const Icon(Icons.keyboard_arrow_right_rounded, size: 20),
                contentPadding: EdgeInsets.zero,
                onTap: () => _launchUrl('https://tinymaze-policy.example.com'),
              ),
              ListTile(
                title: const Text('Terms of Service'),
                trailing: const Icon(Icons.keyboard_arrow_right_rounded, size: 20),
                contentPadding: EdgeInsets.zero,
                onTap: () => _launchUrl('https://tinymaze-terms.example.com'),
              ),
              ListTile(
                title: const Text('Rate App'),
                trailing: const Icon(Icons.star_outline_rounded, size: 20),
                contentPadding: EdgeInsets.zero,
                onTap: () => _launchUrl('https://play.google.com/store/apps/details?id=com.tinymaze.game'),
              ),
              ListTile(
                title: const Text('Feedback'),
                trailing: const Icon(Icons.feedback_outlined, size: 20),
                contentPadding: EdgeInsets.zero,
                onTap: () => _launchUrl('mailto:feedback@tinymaze.example.com'),
              ),
              
              const SizedBox(height: 24),
              _SectionHeader(title: 'Data & Maintenance', theme: theme),
              ListTile(
                title: const Text('Clear App Data'),
                subtitle: Text(
                  'Reset all progress and settings',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: colorScheme.onSurface.withOpacity(0.7),
                  ),
                ),
                trailing: Icon(Icons.delete_outline_rounded, color: colorScheme.error),
                contentPadding: EdgeInsets.zero,
                onTap: () => _showClearDataDialog(context, viewModel),
              ),

              const SizedBox(height: 32),
              Center(
                child: Column(
                  children: [
                    Text(
                      'TinyMaze v1.0.0',
                      style: theme.textTheme.labelMedium?.copyWith(
                        color: colorScheme.onSurface.withOpacity(0.4),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                        'Built for Focus and Precision',
                        style: theme.textTheme.labelSmall?.copyWith(
                          color: colorScheme.onSurface.withOpacity(0.2),
                          fontStyle: FontStyle.italic,
                        ),
                      ),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  void _showClearDataDialog(BuildContext context, SettingsViewModel viewModel) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Clear All Data?'),
        content: const Text(
          'This will permanently reset all your progress and settings. This action cannot be undone.'
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          TextButton(
            onPressed: () {
              viewModel.clearAppData();
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('All data cleared successfully')),
              );
            },
            child: Text(
              'Clear Everything',
              style: TextStyle(color: Theme.of(context).colorScheme.error),
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _launchUrl(String url) async {
    final uri = Uri.parse(url);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }
}

class _SectionHeader extends StatelessWidget {
  final String title;
  final ThemeData theme;

  const _SectionHeader({required this.title, required this.theme});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12.0),
      child: Text(
        title.toUpperCase(),
        style: theme.textTheme.labelMedium?.copyWith(
          color: theme.colorScheme.primary,
          fontWeight: FontWeight.bold,
          letterSpacing: 1.2,
        ),
      ),
    );
  }
}
