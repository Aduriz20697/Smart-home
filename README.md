# Smart Home Management System

A comprehensive web-based smart home control system that provides centralized management of IoT devices, automation rules, and security monitoring.

## Project Structure

```
SmartHome/
├── docs/
│   ├── problem-statement.md
│   └── srs-document.md
├── diagrams/
│   └── uml-diagrams.md
└── src/
    ├── index.html
    ├── style.css
    └── script.js
```

## Features

- **Device Control**: Centralized control of lights, climate, security, and appliances
- **Automation**: Rule-based automation with scheduling capabilities
- **Security Monitoring**: Real-time security status and alerts
- **Energy Management**: Energy consumption tracking and reporting
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

1. Open `src/index.html` in a web browser
2. Navigate through different tabs (Dashboard, Devices, Automation, Security)
3. Interact with device controls and toggle switches
4. View real-time updates and notifications

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser
- Responsive design supports mobile and desktop viewing

## Documentation

- **Problem Statement**: See `docs/problem-statement.md`
- **Software Requirements Specification**: See `docs/srs-document.md`
- **UML Diagrams**: See `diagrams/uml-diagrams.md`

## Architecture

The system follows a layered architecture:
- **Presentation Layer**: HTML/CSS/JavaScript web interface
- **Business Logic**: Device control and automation logic
- **Service Layer**: Communication and notification services
- **Data Layer**: Local storage and configuration

## Key Components

1. **SmartHomeController**: Main JavaScript class managing system functionality
2. **Device Management**: Control and monitoring of smart devices
3. **Automation Engine**: Rule-based automation system
4. **Security System**: Monitoring and alert management
5. **User Interface**: Responsive web-based dashboard

## Future Enhancements

- Backend API integration
- Real IoT device connectivity
- Advanced analytics and reporting
- Voice control integration
- Mobile application development