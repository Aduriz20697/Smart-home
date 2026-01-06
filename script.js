// Smart Home Management System JavaScript

class SmartHomeController {
    constructor() {
        this.devices = {
            lights: { livingRoom: true, kitchen: false, bedroom: false },
            climate: { livingRoom: 22, bedroom: 20 },
            security: { cameras: true, doors: true, sensors: true },
            appliances: { coffeeMaker: true, tv: false, fan: true }
        };
        this.init();
    }

    init() {
        this.setupTabNavigation();
        this.setupDeviceControls();
        this.updateStats();
        this.setupAutomation();
    }

    setupTabNavigation() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                
                // Remove active class from all tabs and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding content
                button.classList.add('active');
                document.getElementById(`${targetTab}-tab`).classList.add('active');
            });
        });
    }

    setupDeviceControls() {
        // Toggle buttons for devices
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        toggleButtons.forEach(button => {
            button.addEventListener('click', () => {
                button.classList.toggle('active');
                this.updateDeviceStatus(button);
            });
        });

        // Device control buttons
        const deviceButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
        deviceButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleDeviceAction(e.target);
            });
        });

        // Sliders for brightness and temperature
        const sliders = document.querySelectorAll('input[type="range"]');
        sliders.forEach(slider => {
            slider.addEventListener('input', (e) => {
                this.handleSliderChange(e.target);
            });
        });
    }

    updateDeviceStatus(button) {
        const deviceItem = button.closest('.device-item');
        if (deviceItem) {
            const statusText = deviceItem.querySelector('span');
            const isActive = button.classList.contains('active');
            
            if (statusText.textContent.includes('Lights')) {
                statusText.textContent = `Lights: ${isActive ? 'ON' : 'OFF'}`;
            } else if (statusText.textContent.includes('TV')) {
                statusText.textContent = `TV: ${isActive ? 'ON' : 'OFF'}`;
            } else if (statusText.textContent.includes('Coffee')) {
                statusText.textContent = `Coffee Maker: ${isActive ? 'ON' : 'OFF'}`;
            } else if (statusText.textContent.includes('Fan')) {
                statusText.textContent = `Fan: ${isActive ? 'ON' : 'OFF'}`;
            }
        }
        this.updateStats();
    }

    handleDeviceAction(button) {
        if (button.textContent === 'Toggle') {
            this.showNotification('Device toggled successfully');
        } else if (button.textContent.includes('°C')) {
            this.showNotification('Temperature adjusted');
        } else if (button.textContent === 'View Live') {
            this.showNotification('Opening camera feed...');
        }
    }

    handleSliderChange(slider) {
        if (slider.classList.contains('brightness-slider')) {
            this.showNotification(`Brightness set to ${slider.value}%`);
        } else if (slider.classList.contains('temp-slider')) {
            const tempButton = slider.parentElement.querySelector('.btn-primary');
            tempButton.textContent = `${slider.value}°C`;
            this.showNotification(`Temperature set to ${slider.value}°C`);
        }
    }

    updateStats() {
        const activeDevices = document.querySelectorAll('.toggle-btn.active').length;
        const deviceCount = document.getElementById('device-count');
        const energyUsage = document.getElementById('energy-usage');
        
        if (deviceCount) {
            deviceCount.textContent = `${activeDevices + 8} Devices`;
        }
        
        if (energyUsage) {
            const usage = (activeDevices * 0.2 + 1.2).toFixed(1);
            energyUsage.textContent = `${usage} kW`;
        }
    }

    setupAutomation() {
        // Simulate automation rules
        setInterval(() => {
            this.checkAutomationRules();
        }, 30000); // Check every 30 seconds
    }

    checkAutomationRules() {
        const now = new Date();
        const hour = now.getHours();
        
        // Morning routine (7 AM)
        if (hour === 7 && now.getMinutes() === 0) {
            this.triggerMorningRoutine();
        }
        
        // Night security (11 PM)
        if (hour === 23 && now.getMinutes() === 0) {
            this.triggerNightSecurity();
        }
    }

    triggerMorningRoutine() {
        this.showNotification('Morning routine activated: Lights and coffee maker turned on');
        // Simulate turning on devices
        const lightButtons = document.querySelectorAll('.device-item .toggle-btn');
        lightButtons.forEach(btn => {
            if (btn.closest('.device-item').textContent.includes('Lights')) {
                btn.classList.add('active');
            }
        });
    }

    triggerNightSecurity() {
        this.showNotification('Night security mode activated');
        // Update security status
        const securityBadges = document.querySelectorAll('.status-badge');
        securityBadges.forEach(badge => {
            badge.classList.add('active');
        });
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: var(--shadow);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize the Smart Home Controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SmartHomeController();
});

// Simulate real-time updates
setInterval(() => {
    const energyElement = document.getElementById('energy-usage');
    if (energyElement) {
        const currentUsage = parseFloat(energyElement.textContent);
        const variation = (Math.random() - 0.5) * 0.2;
        const newUsage = Math.max(0.5, currentUsage + variation);
        energyElement.textContent = `${newUsage.toFixed(1)} kW`;
    }
}, 5000);