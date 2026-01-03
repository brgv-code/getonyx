# Contributing to SaaS Template

Thank you for your interest in contributing to the SaaS Template! This document provides guidelines and instructions for contributing.

## How to Contribute

### Reporting Issues

If you find a bug or have a suggestion for improvement:

1. Check if the issue already exists in the [Issues](../../issues) section
2. If not, create a new issue with:
   - Clear description of the problem or feature request
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Environment details (Node version, OS, etc.)

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes following the existing code style
4. Test your changes thoroughly
5. Update documentation if needed
6. Commit your changes (`git commit -m 'Add some amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Code Style

- Follow the existing code style and patterns
- Use TypeScript strict mode
- Follow the Feature-Sliced Design pattern
- Keep Server Actions thin (validation + auth only)
- Put business logic in services
- Add comments for complex logic
- Update documentation for new features

### Testing

- Test your changes locally
- Ensure the System Diagnostics page (`/test-health`) passes
- Test with both dummy and real API keys
- Verify no TypeScript errors

## Development Setup

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## Questions?

Feel free to open an issue for any questions or discussions!

