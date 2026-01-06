# UML Diagrams for Smart Home Management System

## Task 3: Use Case Diagram

### Actors:
- **Homeowner** (Primary User)
- **Family Member** (Secondary User)
- **System Administrator**
- **Smart Device** (External System)

### Use Cases:
1. **Authentication**
   - Login to System
   - Manage User Accounts

2. **Device Management**
   - Discover Devices
   - Register New Device
   - Control Device
   - Monitor Device Status
   - Remove Device

3. **Automation**
   - Create Automation Rule
   - Modify Automation Rule
   - Enable/Disable Automation
   - Schedule Actions

4. **Security**
   - Monitor Security Status
   - Receive Security Alerts
   - Control Security Devices
   - View Camera Feeds

5. **Energy Management**
   - View Energy Consumption
   - Generate Energy Reports
   - Set Energy Limits

```
Use Case Diagram (Text Representation):

Homeowner -----> (Login to System)
Homeowner -----> (Control Device)
Homeowner -----> (Create Automation Rule)
Homeowner -----> (Monitor Security Status)
Homeowner -----> (View Energy Consumption)

Family Member -----> (Login to System)
Family Member -----> (Control Device)
Family Member -----> (Monitor Device Status)

System Administrator -----> (Manage User Accounts)
System Administrator -----> (Register New Device)
System Administrator -----> (Remove Device)

Smart Device <-----> (Discover Devices)
Smart Device <-----> (Monitor Device Status)
```

## Task 4: Activity Diagram - "Control Device" Use Case

```
Activity Diagram: Control Device

[Start] 
   |
   v
[User Selects Device]
   |
   v
[System Validates User Permission] 
   |
   v
<Is User Authorized?>
   |                    |
   v (Yes)              v (No)
[Send Command to Device] [Display Error Message]
   |                    |
   v                    v
[Device Processes Command] [End]
   |
   v
<Command Successful?>
   |                    |
   v (Yes)              v (No)
[Update Device Status]   [Display Error Message]
   |                    |
   v                    v
[Update UI Display]     [End]
   |
   v
[Log Action]
   |
   v
[End]
```

## Task 5: Class Diagram

### Main Classes:

```
+------------------+
|      User        |
+------------------+
| - userId: String |
| - username: String|
| - email: String  |
| - role: UserRole |
+------------------+
| + login()        |
| + logout()       |
| + updateProfile()|
+------------------+

+------------------+
|   SmartDevice    |
+------------------+
| - deviceId: String|
| - name: String   |
| - type: DeviceType|
| - status: Boolean|
| - location: String|
+------------------+
| + turnOn()       |
| + turnOff()      |
| + getStatus()    |
| + updateSettings()|
+------------------+

+------------------+
| AutomationRule   |
+------------------+
| - ruleId: String |
| - name: String   |
| - condition: String|
| - action: String |
| - isActive: Boolean|
+------------------+
| + execute()      |
| + enable()       |
| + disable()      |
+------------------+

+------------------+
|   Dashboard      |
+------------------+
| - userId: String |
| - layout: String |
+------------------+
| + displayDevices()|
| + updateStatus() |
| + showAlerts()   |
+------------------+

+------------------+
| SecuritySystem   |
+------------------+
| - systemId: String|
| - isArmed: Boolean|
| - alertLevel: Int|
+------------------+
| + armSystem()    |
| + disarmSystem() |
| + sendAlert()    |
+------------------+
```

### Relationships:
- User (1) -----> (*) SmartDevice : controls
- User (1) -----> (*) AutomationRule : creates
- User (1) -----> (1) Dashboard : has
- SecuritySystem (1) -----> (*) SmartDevice : monitors

## Task 6: State Chart Diagram - SmartDevice Object

```
State Chart: SmartDevice

[Initial State]
   |
   v
+------------------+
|   Disconnected   |
+------------------+
   |
   | connect()
   v
+------------------+
|    Connected     |
+------------------+
   |
   | initialize()
   v
+------------------+
|      Idle        |
+------------------+
   |                ^
   | turnOn()       | turnOff()
   v                |
+------------------+
|     Active       |
+------------------+
   |                ^
   | error()        | recover()
   v                |
+------------------+
|     Error        |
+------------------+
   |
   | disconnect()
   v
+------------------+
|   Disconnected   |
+------------------+
```

## Task 7: Layered Architecture Diagram

```
+----------------------------------+
|        Presentation Layer        |
|  (Web Interface, Mobile App)     |
+----------------------------------+
                |
                v
+----------------------------------+
|        Business Logic Layer     |
|  (Device Control, Automation,    |
|   Security, Energy Management)   |
+----------------------------------+
                |
                v
+----------------------------------+
|        Service Layer            |
|  (Device Communication,         |
|   Authentication, Notification) |
+----------------------------------+
                |
                v
+----------------------------------+
|        Data Access Layer        |
|  (Database Access, File I/O)    |
+----------------------------------+
                |
                v
+----------------------------------+
|        Data Layer               |
|  (Database, Configuration Files)|
+----------------------------------+
```

## Task 8: Component Diagram

```
Component Diagram:

+-------------------+    +-------------------+
| Web Interface     |    | Mobile App        |
| Component         |    | Component         |
+-------------------+    +-------------------+
         |                        |
         v                        v
+------------------------------------------+
|        API Gateway Component            |
+------------------------------------------+
         |
         v
+-------------------+    +-------------------+
| Authentication    |    | Device Manager    |
| Service           |    | Component         |
+-------------------+    +-------------------+
         |                        |
         v                        v
+-------------------+    +-------------------+
| User Management   |    | Automation Engine |
| Component         |    | Component         |
+-------------------+    +-------------------+
         |                        |
         v                        v
+-------------------+    +-------------------+
| Database          |    | Device Protocol   |
| Component         |    | Adapters          |
+-------------------+    +-------------------+
```

## Task 9: Deployment Diagram

```
Deployment Diagram:

+------------------+
|   User Device    |
|  (Web Browser)   |
+------------------+
         |
         | HTTPS
         v
+------------------+
|   Load Balancer  |
|   (Cloud/Local)  |
+------------------+
         |
         v
+------------------+    +------------------+
|  Web Server 1    |    |  Web Server 2    |
|  (Application)   |    |  (Application)   |
+------------------+    +------------------+
         |                        |
         v                        v
+------------------------------------------+
|           Database Server                |
|        (User Data, Device Config)       |
+------------------------------------------+
         |
         v
+------------------+    +------------------+
|   IoT Gateway    |    |  Security Server |
|   (Device Comm)  |    |  (Monitoring)    |
+------------------+    +------------------+
         |                        |
         v                        v
+------------------+    +------------------+
|  Smart Devices   |    |  Security Cams   |
|  (Home Network)  |    |  (Local Network) |
+------------------+    +------------------+
```