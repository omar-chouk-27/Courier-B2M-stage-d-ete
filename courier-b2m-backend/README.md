# Courier B2M Backend

Spring Boot REST API backend for the Courier B2M delivery management system.

## 🚀 Quick Start

### Prerequisites
- Java 21+
- PostgreSQL 14+
- Maven 3.9+

### Installation

1. **Database Setup**
```bash
# Create database
createdb courier_b2m

# Create user
createuser courier_user
psql -d courier_b2m -c "ALTER USER courier_user WITH PASSWORD 'courier_password';"

# Run initialization script
psql -d courier_b2m -f ../../init-db.sql
```

2. **Build and Run**
```bash
# Build with development profile
mvn clean install -P dev

# Run application
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=dev"

# Application starts on http://localhost:8080
```

## 📁 Project Structure

```
src/main/java/com/omar/courier/
├── model/                          # JPA Entities
│   ├── User.java                  # User entity with roles
│   ├── Order.java                 # Order entity
│   ├── CourierLocation.java        # Location tracking
│   ├── OrderStatusHistory.java     # Audit trail
│   ├── OrderProof.java             # Delivery proofs
│   ├── Notification.java           # Notifications
│   ├── Role.java                   # Role enum (ADMIN, WORKER, COURIER)
│   └── OrderStatus.java            # Order status enum
│
├── dto/                            # Data Transfer Objects
│   ├── LoginRequest.java           # Login credentials
│   ├── LoginResponse.java          # JWT token response
│   ├── UserResponse.java           # User data
│   ├── OrderResponse.java          # Order data
│   ├── CreateOrderRequest.java     # Create order
│   ├── CreateUserRequest.java      # Create user
│   ├── UpdateOrderStatusRequest.java
│   ├── CourierLocationResponse.java
│   ├── NotificationResponse.java
│   └── Other DTOs
│
├── repository/                     # JPA Repositories
│   ├── UserRepository.java
│   ├── OrderRepository.java
│   ├── CourierLocationRepository.java
│   ├── OrderStatusHistoryRepository.java
│   ├── OrderProofRepository.java
│   └── NotificationRepository.java
│
├── service/                        # Business Logic
│   ├── CustomUserDetailsService.java
│   ├── UserService.java            # User operations
│   ├── OrderService.java           # Order operations
│   ├── NotificationService.java    # Notification operations
│   └── CourierLocationService.java # Location operations
│
├── controller/                     # REST Endpoints
│   ├── AuthController.java         # Authentication endpoints
│   ├── UserController.java         # User management endpoints
│   ├── OrderController.java        # Order management endpoints
│   ├── CourierLocationController.java
│   └── NotificationController.java
│
├── security/                       # Security Configuration
│   ├── JwtUtil.java                # JWT token generation & validation
│   ├── JwtAuthFilter.java          # JWT authentication filter
│   └── (SecurityConfig in config/)
│
├── config/                         # Configuration
│   └── SecurityConfig.java         # Spring Security configuration
│
├── util/                           # Utilities
│   └── PricingUtil.java            # Price calculation utilities
│
└── CourierApplication.java         # Main Spring Boot application
```

## 🔐 Authentication

### JWT Token Flow
1. User sends credentials to `/auth/login`
2. Backend validates and returns JWT token
3. Client includes token in `Authorization: Bearer {token}` header
4. `JwtAuthFilter` validates token on each request
5. Invalid tokens result in 401 Unauthorized response

### Token Configuration
```properties
app.jwt.secret=your-256-bit-secret-key
app.jwt.expiration-ms=86400000  # 24 hours
```

## 📊 Database Models

### Users Table
- Stores user information with roles
- Supports location tracking for couriers
- Timestamps for audit trail

### Orders Table
- Complete order lifecycle management
- Location coordinates for pickup/dropoff
- Price calculation and overrides
- Status tracking

### Related Tables
- `order_status_histories` - Complete audit trail
- `courier_locations` - GPS history
- `notifications` - User notifications
- `order_proofs` - Delivery evidence

## 🔌 REST API Endpoints

### Authentication
```
POST   /auth/login              - Login
POST   /auth/validate           - Validate token
```

### Users
```
GET    /users                   - Get all users (Admin)
GET    /users/me                - Get current user
GET    /users/{id}              - Get user by ID
POST   /users                   - Create user (Admin)
PUT    /users/{id}              - Update user
DELETE /users/{id}              - Delete user (Admin)
GET    /users/role/{role}       - Get users by role (Admin)
GET    /users/couriers/active   - Get active couriers
```

### Orders
```
GET    /orders                  - Get all orders
GET    /orders?status={status}  - Filter by status
GET    /orders/{id}             - Get order details
GET    /orders/{id}/history     - Get status history
POST   /orders                  - Create order
PUT    /orders/{id}/status      - Update status
PUT    /orders/{id}/assign      - Assign courier
PUT    /orders/{id}/price       - Override price
GET    /orders/courier/{id}     - Get courier's orders
GET    /orders/user/{id}        - Get user's created orders
```

### Locations
```
POST   /locations/update        - Update current location
GET    /locations/courier/{id}  - Get location history
GET    /locations/courier/{id}/latest
                                - Get latest location
GET    /locations/courier/{id}/recent?limit=10
                                - Get recent locations
```

### Notifications
```
GET    /notifications           - Get all notifications
GET    /notifications/unread    - Get unread notifications
GET    /notifications/unread-count
                                - Get unread count
PUT    /notifications/{id}/read - Mark as read
PUT    /notifications/read-all  - Mark all as read
DELETE /notifications/{id}      - Delete notification
```

## 🔧 Configuration

### Development (application-dev.properties)
```properties
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
logging.level.com.omar.courier=DEBUG
```

### Production (application-prod.properties)
```properties
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
logging.level.com.omar.courier=INFO
```

## 🧪 Testing

### Manual Testing with cURL

```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@courier.com","password":"password123"}'

# Get all users (replace TOKEN)
curl -X GET http://localhost:8080/api/users \
  -H "Authorization: Bearer TOKEN"

# Create order
curl -X POST http://localhost:8080/api/orders \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "pickupAddress": "123 Main St",
    "dropoffAddress": "456 Oak Ave",
    "pickupLat": 40.7128,
    "pickupLng": -74.0060,
    "dropoffLat": 40.7589,
    "dropoffLng": -73.9851
  }'
```

## 📈 Performance Tuning

### Database Optimization
- Indexes on frequently queried columns
- Connection pooling (HikariCP)
- Batch processing for updates

### Application Optimization
- Lazy loading of relationships
- DTO projections to reduce data transfer
- Query optimization with JPA

### Caching
- Spring Cache for frequently accessed data
- Redis integration for distributed caching

## 🚀 Deployment

### Docker Deployment
```bash
# Build image
docker build -t courier-b2m-backend:latest .

# Run container
docker run -d \
  -e DATABASE_URL=jdbc:postgresql://host:5432/courier_b2m \
  -e JWT_SECRET=your-secret \
  -p 8080:8080 \
  courier-b2m-backend:latest
```

### Kubernetes Deployment
```bash
# Apply deployment
kubectl apply -f k8s/backend-deployment.yaml

# Check status
kubectl get pods
kubectl logs -f pod-name
```

## 🔍 Monitoring

### Health Check
```bash
curl http://localhost:8080/api/auth/validate
```

### Logs
```bash
# Application logs
tail -f logs/application.log

# Docker logs
docker logs -f courier-b2m-backend
```

## 🐛 Common Issues

### Database Connection Failed
- Check PostgreSQL is running
- Verify credentials in application properties
- Ensure database exists

### JWT Token Invalid
- Verify JWT_SECRET is consistent
- Check token hasn't expired
- Ensure Authorization header format is correct

### CORS Issues
- Verify cors.allowed-origins in configuration
- Check request origin matches allowed origins
- Ensure preflight OPTIONS requests are handled

## 📚 Dependencies

- Spring Boot 3.3.4
- PostgreSQL Driver
- Spring Security
- JWT (JJWT)
- Lombok
- JPA/Hibernate

See `pom.xml` for complete dependency list.

## 🔗 Related Documentation

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security Documentation](https://spring.io/projects/spring-security)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Documentation](https://jwt.io/)

## 📝 Development Guidelines

1. Use DTOs for API responses
2. Implement proper exception handling
3. Add logging at appropriate levels
4. Write unit tests for services
5. Use transactions for database operations
6. Follow RESTful API conventions

---

**Version**: 1.0.0  
**Status**: Production Ready ✅
