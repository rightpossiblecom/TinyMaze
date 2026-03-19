import 'package:flutter/material.dart';

class AboutScreen extends StatelessWidget {
  const AboutScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    
    return Scaffold(
      backgroundColor: colorScheme.surface,
      appBar: AppBar(
        title: const Text('About TinyMaze'),
        backgroundColor: Colors.transparent,
        foregroundColor: colorScheme.onSurface,
        elevation: 0,
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 32),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // App Logo / Symbol (placeholder)
            Center(
              child: Container(
                width: 100,
                height: 100,
                decoration: BoxDecoration(
                  color: colorScheme.primary.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: Icon(
                  Icons.gesture_rounded,
                  size: 48,
                  color: colorScheme.primary,
                ),
              ),
            ),
            const SizedBox(height: 16),
            Text(
              'TinyMaze',
              textAlign: TextAlign.center,
              style: theme.textTheme.displaySmall?.copyWith(
                color: colorScheme.primary,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Version 1.0.0',
              textAlign: TextAlign.center,
              style: theme.textTheme.labelMedium?.copyWith(
                color: colorScheme.onSurface.withOpacity(0.4),
              ),
            ),
            
            const SizedBox(height: 32),
            _AboutSection(
              title: 'What is TinyMaze?',
              description: 'TinyMaze is a precision-based game designed to improve patience and control. The goal is simple: guide the dot through narrow paths and reach the destination without touching the walls.',
              theme: theme,
            ),
            
            const SizedBox(height: 24),
            _AboutSection(
              title: 'The Philosophy',
              description: 'In a world that moves too fast, TinyMaze offers a moment of calm focus. Success requires deep attention and steady hands. Each level is carefully crafted to challenge your precision.',
              theme: theme,
            ),

            const SizedBox(height: 24),
            _AboutSection(
              title: 'Privacy & Data',
              description: 'We believe in privacy. TinyMaze does not collect any personal data, does not require an account, and stores all progress locally on your device.',
              theme: theme,
            ),
            
            const SizedBox(height: 32),
            OutlinedButton(
              onPressed: () => showLicensePage(
                context: context,
                applicationName: 'TinyMaze',
                applicationVersion: '1.0.0',
              ),
              child: const Text('View Licenses'),
            ),
            
            const SizedBox(height: 48),
            Text(
              '© 2026 TinyMaze',
              textAlign: TextAlign.center,
              style: theme.textTheme.labelSmall?.copyWith(
                color: colorScheme.onSurface.withOpacity(0.2),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _AboutSection extends StatelessWidget {
  final String title;
  final String description;
  final ThemeData theme;

  const _AboutSection({
    required this.title,
    required this.description,
    required this.theme,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: theme.textTheme.titleMedium?.copyWith(
            color: theme.colorScheme.primary,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 8),
        Text(
          description,
          style: theme.textTheme.bodyMedium?.copyWith(
            color: theme.colorScheme.onSurface.withOpacity(0.7),
            height: 1.5,
          ),
        ),
      ],
    );
  }
}
