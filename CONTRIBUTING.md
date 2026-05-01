# Contributing to AI Code Review Assistant

## Development Workflow

1. **Create a feature branch:**
```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes:**
- Follow the existing code style
- Add tests for new features
- Update documentation as needed

3. **Run tests and linting:**
```bash
npm test
npm run lint
npm run type-check
```

4. **Commit your changes:**
```bash
git commit -m "feat: add your feature description"
```

5. **Push and create a pull request:**
```bash
git push origin feature/your-feature-name
```

## Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use Prettier for formatting
- Write descriptive commit messages
- Add comments for complex logic

## Testing

- Write unit tests for services and utilities
- Write integration tests for API endpoints
- Aim for 80%+ code coverage
- Test both happy path and error cases

## Documentation

- Update README.md for user-facing changes
- Update docs/ for architectural changes
- Add JSDoc comments for public APIs
- Update CLAUDE.md for project-level changes

## Pull Request Process

1. Ensure all tests pass
2. Update documentation
3. Request review from maintainers
4. Address feedback
5. Merge when approved

## Reporting Issues

- Use GitHub Issues for bug reports
- Include reproduction steps
- Provide error messages and logs
- Specify your environment (OS, Node version, etc.)

## Feature Requests

- Describe the use case
- Explain the expected behavior
- Provide examples if possible
- Consider backwards compatibility

## Questions?

Open a discussion or contact the maintainers.
