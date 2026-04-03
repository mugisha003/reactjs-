# Denis Job - React Application

A modern, responsive web application built with React, Vite, and Tailwind CSS. This project showcases a clean, professional interface with two main features: a functional calculator and an interactive todo list manager.

![App Screenshot](public/images/1.png)
![App Screenshot](public/images/2.png)

## 🚀 Project Overview

This application demonstrates modern React development practices with a focus on user experience and clean design. The project features a tabbed interface allowing users to switch between a calculator and todo list functionality seamlessly.

**Author:** Mugisha Denis  
**Version:** 1.0.0  
**License:** MIT

## 🛠️ Tech Stack

- **Frontend Framework:** React 19.2.4
- **Build Tool:** Vite 8.0.1
- **Styling:** Tailwind CSS 4.2.2
- **Package Manager:** npm
- **Code Quality:** ESLint with React-specific rules

## 📋 Features

### Calculator
- Basic arithmetic operations (addition, subtraction, multiplication, division)
- Clean, intuitive interface
- Responsive design for mobile and desktop
- Real-time calculation display

### Todo List
- Add, edit, and delete tasks
- Mark tasks as complete/incomplete
- Persistent task management
- Clean, organized interface

### General Features
- Responsive design that works on all devices
- Smooth transitions and micro-interactions
- Professional UI with Tailwind CSS
- Clean, maintainable code structure
- Component-based architecture

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm (version 9 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd denis-job
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 📝 Available Scripts

Here are the commands I used during development and their purposes:

### `npm run dev`
- **Purpose:** Starts the development server with hot module replacement (HMR)
- **Why it's important:** This command allows for real-time development with instant feedback when code changes are made
- **Benefits:** Fast development cycle, automatic browser refresh, and efficient debugging

### `npm run build`
- **Purpose:** Creates an optimized production build of the application
- **Why it's important:** Prepares the application for deployment by bundling and minifying all assets
- **Benefits:** Reduced file sizes, optimized performance, and production-ready code

### `npm run preview`
- **Purpose:** Serves the production build locally for testing
- **Why it's important:** Allows you to test the production build before deployment
- **Benefits:** Verify production behavior, test optimizations, and ensure everything works as expected

### `npm run lint`
- **Purpose:** Runs ESLint to check code quality and identify potential issues
- **Why it's important:** Maintains code consistency, catches bugs early, and enforces best practices
- **Benefits:** Cleaner code, fewer bugs, and better maintainability

## 🏗️ Project Structure

```
denis-job/
├── public/
│   ├── images/          # Application screenshots
│   ├── favicon.svg      # Application favicon
│   └── icons.svg        # Icon assets
├── src/
│   ├── components/      # Reusable React components
│   │   ├── Calculator.jsx
│   │   └── TodoList.jsx
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application-specific styles
│   └── index.css        # Global styles
├── .gitignore           # Git ignore rules
├── README.md            # This file
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── postcss.config.js    # PostCSS configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite build configuration
```

## 🎨 Design Decisions

### Component Architecture
- **Modular Design:** Each feature (Calculator, TodoList) is encapsulated in its own component
- **State Management:** Local state management with React hooks for simplicity
- **Reusable Components:** Components designed to be reusable and maintainable

### Styling Approach
- **Tailwind CSS:** Chosen for rapid development and consistent design system
- **Responsive Design:** Mobile-first approach with breakpoints for all screen sizes
- **Clean UI:** Minimal, professional design with focus on usability

### Development Workflow
- **Vite:** Selected for fast development server and optimized builds
- **ESLint:** Integrated for code quality and consistency
- **Git Version Control:** Proper version control with meaningful commits

## 🔧 Configuration Files

### Vite Configuration
- Optimized for React development
- Includes necessary plugins for React support
- Configured for optimal build performance

### Tailwind CSS Configuration
- Custom color palette for consistent branding
- Responsive breakpoints for mobile-first design
- Utility-first approach for rapid styling

### ESLint Configuration
- React-specific rules for best practices
- Modern JavaScript syntax support
- Code formatting and consistency checks

## 🚀 Deployment

The application is ready for deployment on any static hosting service:

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting provider

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Mugisha Denis**
- Frontend Developer
- React Specialist
- Modern Web Development Enthusiast

---

Built with ❤️ using React, Vite, and Tailwind CSS
