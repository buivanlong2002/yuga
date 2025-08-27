# YugaStore - Microservices E-commerce Application

A modern e-commerce application built with Spring Boot 3.4.5, Spring Cloud 2024.0.0, and MySQL.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React UI      │    │   API Gateway   │    │  Eureka Server  │
│   (Frontend)    │◄──►│   (Port 8081)   │◄──►│   (Port 8761)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                ┌───────────────┼───────────────┐
                │               │               │
        ┌───────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
        │   Products   │ │     Cart    │ │  Checkout   │
        │   Service    │ │   Service   │ │   Service   │
        │  (Port 8082) │ │ (Port 8083) │ │ (Port 8086) │
        └──────────────┘ └─────────────┘ └─────────────┘
                │               │               │
                └───────────────┼───────────────┘
                                │
                        ┌───────▼──────┐
                        │    Login     │
                        │   Service    │
                        │ (Port 8085)  │
                        └──────────────┘
```

## 📋 Services Overview

### ✅ Completed Services

| Service | Port | Status | Description |
|---------|------|--------|-------------|
| **Eureka Server** | 8761 | ✅ Complete | Service Discovery |
| **API Gateway** | 8081 | ✅ Complete | Routing & Load Balancing |
| **Products Service** | 8082 | ✅ Complete | Product Management |
| **Cart Service** | 8083 | ✅ Complete | Shopping Cart |
| **Checkout Service** | 8086 | ✅ Complete | Order Processing |
| **Login Service** | 8085 | ✅ Complete | Authentication & Authorization |

## 🚀 Quick Start

### Prerequisites
- Java 21
- Maven 3.9+
- MySQL 8.0+

### 1. Database Setup
```sql
-- Create databases
CREATE DATABASE products_db;
CREATE DATABASE cart_db;
CREATE DATABASE checkout_db;
CREATE DATABASE login_db;

-- Create user (optional)
CREATE USER 'yuga'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'yuga'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Start Services

#### Start Eureka Server First
```bash
cd eureka-server
mvn spring-boot:run
```
Access: http://localhost:8761

#### Start API Gateway
```bash
cd api-gateway
mvn spring-boot:run
```
Access: http://localhost:8081

#### Start Microservices
```bash
# Products Service
cd products-service
mvn spring-boot:run

# Cart Service
cd cart-service
mvn spring-boot:run

# Checkout Service
cd checkout-service
mvn spring-boot:run

# Login Service
cd login-service
mvn spring-boot:run
```

## 🔌 API Endpoints

### Through API Gateway (Port 8081)
```
GET    /api/products/**     → Products Service
GET    /api/cart/**         → Cart Service
POST   /api/checkout/**     → Checkout Service
POST   /api/auth/**         → Login Service
```

### Direct Service Access
```
Products Service:  http://localhost:8082
Cart Service:      http://localhost:8083
Checkout Service:  http://localhost:8086
Login Service:     http://localhost:8085
```

## 📊 Service Details

### Eureka Server (Port 8761)
- **Purpose**: Service Discovery
- **Features**: Service registration, health monitoring
- **Access**: http://localhost:8761

### API Gateway (Port 8081)
- **Purpose**: Single entry point for all requests
- **Features**: 
  - Route forwarding
  - Load balancing
  - Service discovery integration
  - Health checks
- **Routes**:
  - `/api/products/**` → Products Service
  - `/api/cart/**` → Cart Service
  - `/api/checkout/**` → Checkout Service
  - `/api/auth/**` → Login Service

### Products Service (Port 8082)
- **Purpose**: Product catalog management
- **Features**:
  - CRUD operations for products
  - Product search and filtering
  - Category management
  - Stock management
- **Database**: `products_db`

### Cart Service (Port 8083)
- **Purpose**: Shopping cart management
- **Features**:
  - Add/remove items from cart
  - Update quantities
  - Cart summary
  - User-specific carts
- **Database**: `cart_db`

### Checkout Service (Port 8086)
- **Purpose**: Order processing and checkout
- **Features**:
  - Process orders
  - Stock validation
  - Cart clearing after checkout
  - Order status management
- **Database**: `checkout_db`
- **Dependencies**: Products Service, Cart Service

### Login Service (Port 8085)
- **Purpose**: Authentication and authorization
- **Features**:
  - User registration
  - User login
  - JWT token generation
  - Token validation
  - Password encryption
- **Database**: `login_db`

## 🔧 Configuration

### Database Configuration
All services use MySQL with the following default settings:
- **Host**: localhost
- **Port**: 3306
- **Username**: root
- **Password**: password

### JWT Configuration (Login Service)
- **Secret**: Configurable in `application.yml`
- **Expiration**: 24 hours (configurable)

## 🛠️ Development

### Build All Services
```bash
mvn clean compile
```

### Run Tests
```bash
mvn test
```

### Build Individual Service
```bash
mvn clean compile -pl <service-name>
```

## 📝 API Documentation

### Products Service
```
GET    /products              - Get all products
GET    /products/{id}         - Get product by ID
POST   /products              - Create new product
PUT    /products/{id}         - Update product
DELETE /products/{id}         - Delete product
GET    /products/search       - Search products
GET    /products/category/{category} - Get products by category
```

### Cart Service
```
GET    /cart/{userId}         - Get user's cart
POST   /cart/{userId}/add     - Add item to cart
PUT    /cart/{userId}/update  - Update item quantity
DELETE /cart/{userId}/remove  - Remove item from cart
DELETE /cart/{userId}/clear   - Clear entire cart
GET    /cart/{userId}/summary - Get cart summary
```

### Checkout Service
```
POST   /checkout/process      - Process checkout
GET    /checkout/orders/{userId} - Get user's orders
PUT    /checkout/orders/{orderId}/status - Update order status
DELETE /checkout/orders/{orderId}/cancel - Cancel order
```

### Login Service
```
POST   /auth/register         - Register new user
POST   /auth/login            - User login
POST   /auth/validate         - Validate JWT token
POST   /auth/username         - Get username from token
```

## 🚨 Troubleshooting

### Common Issues
1. **Service not found**: Make sure Eureka Server is running first
2. **Database connection**: Check MySQL is running and credentials are correct
3. **Port conflicts**: Ensure no other services are using the same ports

### Health Checks
All services provide health check endpoints:
```
GET /actuator/health
```

### Logs
Enable debug logging by setting in `application.yml`:
```yaml
logging:
  level:
    com.example: DEBUG
```

## 🐳 Docker Setup

Dự án đã được containerized với Docker. Xem [DOCKER_README.md](DOCKER_README.md) để biết hướng dẫn chi tiết.

### Quick Docker Commands

```bash
# Build all Docker images
./docker-build.sh

# Run all services
./docker-run.sh

# Run in development mode (with hot reload)
./docker-dev.sh

# Stop all services
docker-compose down
```

### Docker Services

| Service | Port | Container Name |
|---------|------|----------------|
| MySQL | 3306 | yuga-mysql |
| Eureka Server | 8761 | yuga-eureka-server |
| API Gateway | 8081 | yuga-api-gateway |
| Products Service | 8082 | yuga-products-service |
| Cart Service | 8083 | yuga-cart-service |
| Checkout Service | 8086 | yuga-checkout-service |
| Login Service | 8085 | yuga-login-service |
| React UI | 3000 | yuga-react-ui |

## 🔄 Next Steps
- [x] Add React UI frontend
- [ ] Implement Circuit Breaker patterns
- [ ] Add API documentation with Swagger
- [ ] Implement monitoring with Micrometer
- [x] Add Docker containerization
- [ ] Implement CI/CD pipeline

## 📄 License
This project is licensed under the MIT License. 