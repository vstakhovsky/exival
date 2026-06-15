# Contributing to Exival

Thank you for your interest in contributing to Exival! This document provides guidelines and instructions for contributing.

## Code of Conduct

This project and its contributors are expected to adhere to the following code of conduct:

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When creating a bug report, include:

- A clear and descriptive title
- Steps to reproduce the issue
- Expected behavior vs. actual behavior
- Environment details (OS, Node version, etc.)
- Relevant logs or error messages

### Suggesting Enhancements

Enhancement suggestions are welcomed! Please provide:

- A clear and descriptive title
- A detailed description of the proposed enhancement
- Use cases and benefits
- Potential implementation approaches (if applicable)

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** while following our coding standards
3. **Add tests** for new functionality or bug fixes
4. **Update documentation** as needed
5. **Ensure all tests pass**
6. **Submit a pull request** with a clear description of changes

#### Coding Standards

- Use TypeScript for all engine code
- Follow existing code style and conventions
- Add JSDoc comments for public APIs
- Include meaningful commit messages
- Keep functions focused and modular
- Use descriptive variable and function names

#### Commit Message Format

Follow conventional commits:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Test additions or changes
- `chore`: Build process or tooling changes

Example:
```
feat(scoring): add new dimension for regulatory compliance

Adds a new scoring dimension to evaluate regulatory compliance
for artifacts in regulated industries.
```

### Adding Custom Capabilities

Exival is designed to be extended with custom Sifters, subagents, skills, and hooks. See the documentation:

- [creating-custom-agents.md](docs/creating-custom-agents.md)
- [creating-custom-subagents.md](docs/creating-custom-subagents.md)
- [creating-custom-skills.md](docs/creating-custom-skills.md)
- [creating-custom-hooks.md](docs/creating-custom-hooks.md)

All custom capabilities must pass the **Draft → Validate → Test → Human Review → Activate** flow.

### Documentation

Documentation improvements are valuable contributions! Please:

- Keep language clear and concise
- Update relevant sections when adding features
- Include examples where helpful
- Follow existing documentation structure

## Development Workflow

### Setting Up

```bash
# Clone your fork
git clone https://github.com/your-username/exival.git
cd exival

# Install dependencies (when package.json exists)
npm install

# Run tests (when test framework is implemented)
npm test
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- scoring/readiness-score.test.ts

# Run tests in watch mode
npm test -- --watch
```

### Building

```bash
# Build the project
npm run build

# Build in watch mode
npm run build:watch
```

## Project Structure

```
exival/
├── engine/          # Core TypeScript engine
│   ├── intake/      # Artifact classification and parsing
│   ├── context/     # Work Context Graph
│   ├── orchestrator/ # Review orchestration
│   ├── harness/     # Validation harness
│   ├── registry/    # Capability registry
│   ├── gates/       # Quality gates
│   ├── scoring/     # Readiness Score calculation
│   ├── reporting/   # Report schemas
│   └── traces/      # Trace recording
├── agents/          # Sifters (reviewer agents)
├── subagents/       # Narrow task workers
├── skills/          # Reusable review playbooks
├── hooks/           # Lifecycle checks
├── evals/           # Evaluation tests
├── examples/        # Example artifacts and reviews
├── adapters/        # External integrations
├── docs/            # Documentation
└── apps/            # Demo applications
```

## Getting Help

- Create an issue for bugs or feature requests
- Start a discussion for questions
- Check existing documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
