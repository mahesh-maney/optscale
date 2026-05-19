# IntruceptFinOps Architecture Documentation

## Overview

IntruceptFinOps is a **cloud-native microservices-based FinOps platform** designed for multi-cloud cost optimization and management. The platform is deployed on Kubernetes and follows a distributed architecture pattern with 60+ microservices.

## Technology Stack

### Backend
- **Language**: Python 3.12
- **Web Framework**: Tornado (async)
- **API**: REST (v2) + GraphQL
- **Message Queue**: RabbitMQ
- **Task Scheduling**: Tornado IOLoop

### Frontend
- **Framework**: React 18.2 + TypeScript
- **Build Tool**: Vite
- **State Management**: Redux
- **UI Library**: Material-UI v5
- **GraphQL Client**: Apollo Client

### Data Stores
- **MariaDB**: Primary relational database
- **MongoDB**: Document storage
- **InfluxDB**: Time-series metrics
- **ClickHouse**: Analytics/OLAP
- **Redis**: Caching
- **Etcd**: Service discovery & config

### Infrastructure
- **Orchestration**: Kubernetes + Helm
- **Monitoring**: Prometheus + Thanos + Grafana
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Ingress**: Nginx
- **Object Storage**: MinIO (S3-compatible)

---

## High-Level Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        WEB[Web Browser]
        API_CLIENT[API Clients]
    end

    subgraph "Ingress Layer"
        NGINX[Nginx Ingress Controller]
    end

    subgraph "Presentation Layer"
        NGUI[ngui - React + GraphQL Server<br/>Port 4000]
        ERROR[error_pages]
        GRAFANA[Grafana Dashboard]
    end

    subgraph "API Gateway Layer"
        REST[rest_api<br/>Port 8999<br/>87+ Handlers]
        AUTH[auth<br/>Port 8905<br/>OAuth Support]
        KEEPER[keeper<br/>Port 8973<br/>Event Tracking]
        HERALD_API[herald api<br/>Email Service]
    end

    subgraph "Business Logic Services"
        INSIDER[insider<br/>api + scheduler + worker<br/>Resource Insights]
        METROCULUS[metroculus<br/>api + scheduler + worker<br/>Metrics Processing]
        KATARA[katara<br/>service + worker<br/>Report Generation]
        SLACKER[slacker<br/>Slack Integration]
        GEMINI[gemini<br/>ML Cost Optimization]
        JIRA[jira_bus + jira_ui<br/>Jira Integration]
    end

    subgraph "Worker Services"
        BUMI[bumischeduler + bumiworker<br/>Budget Management]
        DIWORKER[diworker + diproxy<br/>Data Ingestion]
        RISP[risp_scheduler + risp_worker<br/>RI/SP Optimization]
        TRAPPER[trapper_scheduler + trapper_worker<br/>Resource Metrics]
        BI[bi_exporter + bi_scheduler<br/>BI Data Export]
    end

    subgraph "Observer Services (CronJobs)"
        RES_DISC[resource_discovery<br/>Every 5 min]
        RES_OBS[resource_observer<br/>Every 5 min]
        RES_VIO[resource_violations<br/>Every 5 min]
        CAL_OBS[calendar_observer<br/>Hourly]
        POWER[power_schedule]
        BOOK_OBS[booking_observer]
        ORG_VIO[organization_violations]
    end

    subgraph "Message Queue"
        RABBITMQ[RabbitMQ<br/>Task Queues]
    end

    subgraph "Service Discovery & Config"
        ETCD[etcd<br/>Distributed Config]
    end

    subgraph "Data Layer"
        MARIADB[(MariaDB<br/>auth, rest_api<br/>herald, slacker)]
        MONGODB[(MongoDB<br/>keeper, katara)]
        INFLUXDB[(InfluxDB<br/>Time-series Metrics)]
        CLICKHOUSE[(ClickHouse<br/>Analytics RISP)]
        REDIS[(Redis<br/>Cache & Sessions)]
        MINIO[(MinIO<br/>S3 Storage)]
    end

    subgraph "Monitoring Stack"
        PROMETHEUS[Prometheus]
        THANOS[Thanos<br/>Query + Store + Compact]
        FILEBEAT[Filebeat]
        LOGSTASH[Logstash]
        ELASTIC[(Elasticsearch)]
        KIBANA[Kibana]
    end

    subgraph "Cloud Providers"
        AWS[AWS]
        AZURE[Azure]
        GCP[GCP]
        ALIBABA[Alibaba Cloud]
        K8S[Kubernetes]
        DATABRICKS[Databricks]
        NEBIUS[Nebius]
    end

    subgraph "Cloud Adapter Layer"
        ADAPTER[Cloud Adapters<br/>tools/cloud_adapter]
    end

    %% Client connections
    WEB --> NGINX
    API_CLIENT --> NGINX

    %% Ingress routing
    NGINX --> NGUI
    NGINX --> ERROR
    NGINX --> GRAFANA

    %% Presentation to API
    NGUI --> REST
    NGUI --> AUTH
    NGUI --> KEEPER
    NGUI --> HERALD_API

    %% API to Business Logic
    REST --> INSIDER
    REST --> METROCULUS
    REST --> KATARA
    REST --> SLACKER
    REST --> GEMINI
    REST --> JIRA

    %% Business Logic to Workers
    INSIDER --> RABBITMQ
    METROCULUS --> RABBITMQ
    KATARA --> RABBITMQ
    BUMI --> RABBITMQ
    RISP --> RABBITMQ
    TRAPPER --> RABBITMQ
    DIWORKER --> RABBITMQ

    %% Workers consume from queue
    RABBITMQ --> INSIDER
    RABBITMQ --> METROCULUS
    RABBITMQ --> KATARA
    RABBITMQ --> BUMI
    RABBITMQ --> RISP
    RABBITMQ --> TRAPPER
    RABBITMQ --> DIWORKER

    %% Observer connections
    RES_DISC --> REST
    RES_OBS --> REST
    RES_VIO --> REST
    CAL_OBS --> REST
    POWER --> REST
    BOOK_OBS --> REST
    ORG_VIO --> REST

    %% Service Discovery
    ETCD -.config.-> REST
    ETCD -.config.-> AUTH
    ETCD -.config.-> KEEPER
    ETCD -.config.-> INSIDER
    ETCD -.config.-> METROCULUS

    %% Database connections
    REST --> MARIADB
    AUTH --> MARIADB
    HERALD_API --> MARIADB
    SLACKER --> MARIADB
    KEEPER --> MONGODB
    KATARA --> MONGODB
    TRAPPER --> INFLUXDB
    RISP --> CLICKHOUSE
    REST --> REDIS
    AUTH --> REDIS
    BI --> MINIO
    KATARA --> MINIO

    %% Cloud connections
    DIWORKER --> ADAPTER
    RES_DISC --> ADAPTER
    ADAPTER --> AWS
    ADAPTER --> AZURE
    ADAPTER --> GCP
    ADAPTER --> ALIBABA
    ADAPTER --> K8S
    ADAPTER --> DATABRICKS
    ADAPTER --> NEBIUS

    %% Monitoring
    REST -.metrics.-> PROMETHEUS
    AUTH -.metrics.-> PROMETHEUS
    KEEPER -.metrics.-> PROMETHEUS
    PROMETHEUS --> THANOS
    THANOS --> GRAFANA

    REST -.logs.-> FILEBEAT
    AUTH -.logs.-> FILEBEAT
    FILEBEAT --> LOGSTASH
    LOGSTASH --> ELASTIC
    ELASTIC --> KIBANA

    classDef presentation fill:#e1f5ff,stroke:#01579b,stroke-width:2px
    classDef api fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef business fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef worker fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    classDef observer fill:#fff9c4,stroke:#f57f17,stroke-width:2px
    classDef data fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    classDef infra fill:#e0f2f1,stroke:#004d40,stroke-width:2px
    classDef cloud fill:#fce4ec,stroke:#880e4f,stroke-width:2px

    class NGUI,ERROR,GRAFANA presentation
    class REST,AUTH,KEEPER,HERALD_API api
    class INSIDER,METROCULUS,KATARA,SLACKER,GEMINI,JIRA business
    class BUMI,DIWORKER,RISP,TRAPPER,BI worker
    class RES_DISC,RES_OBS,RES_VIO,CAL_OBS,POWER,BOOK_OBS,ORG_VIO observer
    class MARIADB,MONGODB,INFLUXDB,CLICKHOUSE,REDIS,MINIO data
    class RABBITMQ,ETCD,NGINX,PROMETHEUS,THANOS,FILEBEAT,LOGSTASH,ELASTIC,KIBANA infra
    class AWS,AZURE,GCP,ALIBABA,K8S,DATABRICKS,NEBIUS,ADAPTER cloud
```

---

## Simplified Architecture Diagrams

### 1. Simple Layered Architecture

```mermaid
graph TB
    subgraph "Layer 1: External"
        USER[👤 Users]
        CLOUDS[☁️ Cloud Providers<br/>AWS, Azure, GCP, etc.]
    end

    subgraph "Layer 2: Entry Points"
        UI[🖥️ Web UI<br/>React + GraphQL]
        INGRESS[🌐 API Gateway<br/>Nginx]
    end

    subgraph "Layer 3: Core APIs"
        API[⚙️ REST API<br/>Business Logic]
        AUTH[🔐 Auth Service<br/>OAuth, JWT]
    end

    subgraph "Layer 4: Processing"
        WORKERS[👷 Workers<br/>Async Processing]
        SCHEDULER[⏰ Schedulers<br/>Periodic Tasks]
        QUEUE[📬 RabbitMQ<br/>Message Queue]
    end

    subgraph "Layer 5: Intelligence"
        ML[🤖 ML Engine<br/>Cost Optimization]
        INSIGHTS[💡 Insights<br/>Recommendations]
    end

    subgraph "Layer 6: Data Storage"
        SQL[(🗄️ MariaDB<br/>Main Data)]
        NOSQL[(📝 MongoDB<br/>Events/Logs)]
        TIMESERIES[(📊 InfluxDB<br/>Metrics)]
        CACHE[(⚡ Redis<br/>Cache)]
    end

    USER --> UI
    USER --> INGRESS
    UI --> API
    INGRESS --> API
    API --> AUTH
    API --> QUEUE
    QUEUE --> WORKERS
    QUEUE --> SCHEDULER
    WORKERS --> ML
    WORKERS --> INSIGHTS
    API --> SQL
    API --> CACHE
    WORKERS --> SQL
    WORKERS --> NOSQL
    WORKERS --> TIMESERIES
    WORKERS --> CLOUDS
    SCHEDULER --> CLOUDS

    style USER fill:#e3f2fd,stroke:#1976d2,stroke-width:3px
    style UI fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style API fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style ML fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style SQL fill:#ffebee,stroke:#c62828,stroke-width:2px
```

### 2. User Request Flow (Simplified)

```mermaid
sequenceDiagram
    actor User
    participant UI as Web UI
    participant Nginx as API Gateway
    participant Auth as Auth Service
    participant API as REST API
    participant DB as Database
    participant Cache as Redis

    User->>UI: View Dashboard
    UI->>Nginx: GraphQL Query
    Nginx->>Auth: Validate Token
    Auth-->>Nginx: Token Valid ✓
    Nginx->>API: Get Cost Data
    API->>Cache: Check Cache

    alt Cache Hit
        Cache-->>API: Return Cached Data
    else Cache Miss
        API->>DB: Query Database
        DB-->>API: Return Data
        API->>Cache: Store in Cache
    end

    API-->>Nginx: Response
    Nginx-->>UI: JSON Data
    UI-->>User: Display Dashboard
```

### 3. Cloud Data Ingestion Flow (Simplified)

```mermaid
graph LR
    subgraph "Cloud Providers"
        AWS[AWS APIs]
        AZURE[Azure APIs]
        GCP[GCP APIs]
    end

    subgraph "Ingestion Layer"
        ADAPTER[Cloud Adapters<br/>Unified Interface]
        DISCOVERY[Resource Discovery<br/>Every 5 min]
        DIWORKER[Data Ingestion Worker]
    end

    subgraph "Processing"
        QUEUE[RabbitMQ]
        PROCESS[Process & Transform]
    end

    subgraph "Storage"
        DB[(MariaDB<br/>Resources)]
        METRICS[(InfluxDB<br/>Metrics)]
    end

    AWS --> ADAPTER
    AZURE --> ADAPTER
    GCP --> ADAPTER
    ADAPTER --> DISCOVERY
    ADAPTER --> DIWORKER
    DISCOVERY --> QUEUE
    DIWORKER --> QUEUE
    QUEUE --> PROCESS
    PROCESS --> DB
    PROCESS --> METRICS

    style ADAPTER fill:#e1f5fe,stroke:#0277bd,stroke-width:2px
    style QUEUE fill:#fff9c4,stroke:#f57f17,stroke-width:2px
    style DB fill:#ffebee,stroke:#c62828,stroke-width:2px
```

### 4. Cost Optimization Flow (Simplified)

```mermaid
graph TB
    START[📊 Resource Data<br/>in Database]

    subgraph "Analysis"
        INSIDER[Insider Service<br/>Analyze Usage Patterns]
        GEMINI[Gemini AI<br/>ML Predictions]
        RISP[RISP Service<br/>RI/SP Analysis]
    end

    subgraph "Recommendations"
        RECS[💡 Generate<br/>Recommendations]
        STORE[Store to Database]
    end

    subgraph "Notifications"
        HERALD[Email Alerts]
        SLACK[Slack Messages]
    end

    subgraph "User Action"
        UI[View in Dashboard]
        APPLY[Apply Recommendation]
    end

    START --> INSIDER
    START --> GEMINI
    START --> RISP

    INSIDER --> RECS
    GEMINI --> RECS
    RISP --> RECS

    RECS --> STORE
    STORE --> HERALD
    STORE --> SLACK
    STORE --> UI

    UI --> APPLY
    APPLY --> START

    style START fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style RECS fill:#e8f5e9,stroke:#388e3c,stroke-width:3px
    style APPLY fill:#fff3e0,stroke:#f57c00,stroke-width:2px
```

### 5. System Overview (One-Page View)

```mermaid
graph TB
    subgraph "👥 Users & Clouds"
        USERS[Web Users]
        CLOUDS[AWS/Azure/GCP/etc]
    end

    subgraph "🎨 Frontend"
        REACT[React UI + GraphQL]
    end

    subgraph "🔐 Security"
        AUTH[Authentication<br/>OAuth/JWT]
    end

    subgraph "⚙️ Core Platform"
        API[REST API<br/>87+ Endpoints]
        BUSINESS[Business Services<br/>Optimization, Reports, Metrics]
    end

    subgraph "👷 Background Processing"
        WORKERS[Workers<br/>Async Tasks]
        CRON[Observers<br/>Scheduled Jobs]
        QUEUE[RabbitMQ]
    end

    subgraph "🧠 Intelligence"
        ML[ML Engine<br/>gemini]
        INSIGHTS[Insights<br/>insider]
        OPTIM[Optimization<br/>risp]
    end

    subgraph "💾 Data Layer"
        RELATIONAL[(MariaDB<br/>Core Data)]
        DOCUMENT[(MongoDB<br/>Events)]
        TIMESERIES[(InfluxDB<br/>Metrics)]
        ANALYTICS[(ClickHouse<br/>Analytics)]
        CACHE[(Redis<br/>Cache)]
    end

    subgraph "📊 Observability"
        MONITOR[Prometheus<br/>Thanos<br/>Grafana]
        LOGS[ELK Stack]
    end

    USERS --> REACT
    REACT --> AUTH
    REACT --> API

    API --> BUSINESS
    API --> QUEUE

    QUEUE --> WORKERS
    QUEUE --> CRON

    WORKERS --> ML
    WORKERS --> INSIGHTS
    WORKERS --> OPTIM

    WORKERS --> CLOUDS
    CRON --> CLOUDS

    API --> RELATIONAL
    API --> CACHE
    WORKERS --> DOCUMENT
    WORKERS --> TIMESERIES
    OPTIM --> ANALYTICS

    API -.metrics.-> MONITOR
    WORKERS -.logs.-> LOGS

    style USERS fill:#e3f2fd,stroke:#1976d2,stroke-width:3px
    style REACT fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style API fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style ML fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style RELATIONAL fill:#ffebee,stroke:#c62828,stroke-width:2px
```

### 6. Key Data Flows

```mermaid
flowchart LR
    subgraph "1️⃣ User Action"
        A1[User Login] --> A2[View Costs]
        A2 --> A3[Get Recommendations]
    end

    subgraph "2️⃣ Cloud Sync"
        B1[Discover Resources] --> B2[Fetch Billing]
        B2 --> B3[Collect Metrics]
    end

    subgraph "3️⃣ Analysis"
        C1[Analyze Patterns] --> C2[ML Predictions]
        C2 --> C3[Generate Insights]
    end

    subgraph "4️⃣ Actions"
        D1[Send Alerts] --> D2[Create Reports]
        D2 --> D3[Update Dashboard]
    end

    A3 -.triggers.-> C1
    B3 -.feeds.-> C1
    C3 -.results in.-> D1
    D3 -.updates.-> A2

    style A2 fill:#e3f2fd,stroke:#1976d2
    style B2 fill:#e8f5e9,stroke:#388e3c
    style C2 fill:#f3e5f5,stroke:#7b1fa2
    style D2 fill:#fff3e0,stroke:#f57c00
```

---

## Detailed Component Architecture

### 1. Client Layer
- **Web Browser**: End-user interface
- **API Clients**: External integrations and automation tools

### 2. Ingress Layer
- **Nginx Ingress Controller**: Routes external traffic to internal services
  - TLS termination
  - Load balancing
  - Path-based routing

### 3. Presentation Layer
- **ngui** (Port 4000): Next-Gen UI
  - React 18.2 frontend with TypeScript
  - Apollo GraphQL Server
  - Serves both UI and GraphQL API
  - Multi-language support (i18n)
- **error_pages**: Custom error handling
- **Grafana**: Monitoring dashboards

### 4. API Gateway Layer
- **rest_api** (Port 8999): Main REST API
  - 87+ v2 API handlers
  - Organization management
  - Resource management
  - Cost analysis endpoints

- **auth** (Port 8905): Authentication Service
  - User management
  - OAuth integration (Google, Microsoft)
  - Token validation
  - Role-based access control (RBAC)

- **keeper** (Port 8973): Event Tracking
  - Audit logs
  - User actions
  - Feedback system

- **herald**: Email Notification Service
  - API component
  - Engine component (2 replicas)
  - Template management

### 5. Business Logic Services

#### Cost Optimization
- **insider**: Resource Insights & Recommendations
  - API server
  - Scheduler for periodic analysis
  - Worker for processing recommendations
  - Identifies cost-saving opportunities

- **gemini**: ML-based Cost Optimization
  - Machine learning models
  - Predictive analytics
  - Automated optimization suggestions

- **risp**: Reserved Instance & Savings Plan Optimizer
  - Scheduler for RI/SP analysis
  - Worker for optimization calculations
  - Uses ClickHouse for analytics

#### Metrics & Monitoring
- **metroculus**: Metrics Processing
  - API for metrics queries
  - Scheduler for metric aggregation
  - Worker for metric calculations

- **trapper**: Resource Metric Collection
  - Scheduler for periodic collection
  - Worker for metric ingestion
  - Stores in InfluxDB

#### Reporting & Integration
- **katara**: Report Generation
  - Service API
  - Worker for report processing
  - Scheduled report delivery
  - Uses MongoDB for storage

- **slacker**: Slack Integration
  - Notification delivery
  - Interactive commands
  - Alerts and updates

- **jira_bus + jira_ui**: Jira Integration
  - Atlassian Connect integration
  - Issue tracking
  - Cost tracking in Jira

#### Budget Management
- **bumischeduler + bumiworker**: Budget Management
  - Budget tracking
  - Alert thresholds
  - Forecast calculations

### 6. Worker Services

- **diworker + diproxy**: Data Ingestion
  - Fetches cloud billing data
  - Processes resource metadata
  - Synchronizes cloud accounts

- **bi_exporter + bi_scheduler**: BI Integration
  - Exports to Databricks
  - Scheduled data pipelines
  - Analytics integration

### 7. Observer Services (Kubernetes CronJobs)

These run on schedules to maintain system state:

- **resource_discovery** (Every 5 min)
  - Discovers new cloud resources
  - Updates resource inventory

- **resource_observer** (Every 5 min)
  - Monitors resource changes
  - Tracks resource lifecycle

- **resource_violations** (Every 5 min)
  - Detects policy violations
  - Identifies constraint breaches

- **calendar_observer** (Hourly)
  - Syncs calendar events
  - Updates booking schedules

- **power_schedule**
  - Manages VM power states
  - Implements cost-saving schedules

- **booking_observer**
  - Manages resource bookings
  - Handles booking lifecycle

- **organization_violations**
  - Org-level policy enforcement
  - Compliance checking

- **cleanmongodb** (Weekly)
  - MongoDB maintenance
  - Data cleanup

- **cleaninfluxdb** (Weekly)
  - InfluxDB retention policies
  - Metric cleanup

### 8. Message Queue Layer

- **RabbitMQ**: Asynchronous task processing
  - Decouples schedulers from workers
  - Ensures reliable message delivery
  - Enables horizontal scaling

### 9. Service Discovery & Configuration

- **etcd**: Distributed configuration
  - Service discovery
  - Configuration management
  - Coordination

### 10. Data Layer

- **MariaDB**: Primary relational database
  - Services: auth, rest_api, herald, slacker
  - Tables: organizations, employees, pools, cloud_accounts, resources, etc.

- **MongoDB**: Document storage
  - Services: keeper (events), katara (reports)
  - Flexible schema for audit logs

- **InfluxDB**: Time-series database
  - Metrics from trapper service
  - Resource utilization data
  - High-frequency time-series data

- **ClickHouse**: Analytics database
  - RISP optimization queries
  - OLAP workloads
  - Fast aggregations

- **Redis**: In-memory cache
  - Session management
  - API response caching
  - Rate limiting

- **MinIO**: Object storage (S3-compatible)
  - BI export files
  - Report storage
  - Backup storage

### 11. Monitoring & Observability

#### Metrics Pipeline
- **Prometheus**: Metrics collection
- **Thanos**:
  - Query: Unified query interface
  - Store Gateway: Long-term storage
  - Compactor: Data compaction
  - Receiver: Remote write endpoint
- **Grafana**: Visualization

#### Logging Pipeline
- **Filebeat**: Log collection from pods
- **Logstash**: Log processing and enrichment
- **Elasticsearch**: Log storage and indexing
- **Kibana**: Log visualization and search

### 12. Cloud Integration Layer

**Cloud Adapters** (`tools/cloud_adapter/clouds/`):
- Abstraction layer for cloud provider APIs
- Unified interface for all cloud operations
- Supports:
  - **AWS**: EC2, RDS, S3, etc.
  - **Azure**: VMs, Storage, etc.
  - **GCP**: Compute Engine, Cloud Storage, etc.
  - **Alibaba Cloud**
  - **Kubernetes**: Resource management
  - **Databricks**: Data platform integration
  - **Nebius**: Cloud provider
  - **Environment**: On-premises resources

---

## Data Flow Patterns

### 1. Cloud Data Ingestion Flow
```
Cloud Provider APIs
    → Cloud Adapters
    → diworker
    → MariaDB/MongoDB
```

### 2. Metrics Collection Flow
```
Cloud Resources
    → trapper (scheduler → worker)
    → InfluxDB
    → Thanos
    → Grafana
```

### 3. Recommendation Generation Flow
```
Resource Data (MariaDB)
    → insider (scheduler triggers)
    → RabbitMQ
    → insider worker (analysis)
    → Recommendations (MariaDB)
    → REST API
    → UI
```

### 4. Notification Flow
```
Event Trigger
    → keeper (stores event)
    → herald/slacker
    → RabbitMQ
    → herald_executor/slacker_executor
    → Email/Slack
```

### 5. User Request Flow
```
Browser
    → Nginx
    → ngui (GraphQL)
    → rest_api
    → MariaDB
    → Response
```

### 6. Budget Alert Flow
```
bumischeduler
    → checks budget thresholds (MariaDB)
    → triggers alert
    → herald
    → Email notification
```

---

## Deployment Architecture

### Kubernetes Resources

1. **Deployments** (Stateless services):
   - rest_api (replicas: configurable)
   - auth
   - ngui
   - All worker services
   - All scheduler services

2. **StatefulSets** (Stateful services):
   - MariaDB
   - MongoDB
   - InfluxDB
   - ClickHouse
   - Redis
   - etcd
   - RabbitMQ
   - MinIO

3. **CronJobs** (Scheduled tasks):
   - All observer services
   - Cleanup jobs

4. **Services**:
   - ClusterIP for internal communication
   - LoadBalancer/NodePort for external access

5. **Ingress**:
   - Nginx Ingress Controller
   - TLS certificates
   - Path-based routing

6. **Persistent Volumes**:
   - Database storage
   - MinIO storage
   - Log storage

### High Availability Features

- **Multi-replica deployments** for critical services
- **Persistent storage** for databases
- **Service discovery** via etcd
- **Load balancing** via Kubernetes services
- **Health checks** and auto-restart
- **Rolling updates** with zero downtime

---

## Security Architecture

### Authentication & Authorization
- **OAuth 2.0** integration (Google, Microsoft)
- **JWT tokens** for API authentication
- **Role-based access control** (RBAC)
- **Multi-tenancy** with organization isolation

### Data Security
- **TLS encryption** for all external traffic
- **Secrets management** via Kubernetes secrets
- **Database encryption** at rest
- **Network policies** for pod-to-pod communication

### Cloud Security
- **IAM role assumptions** for cloud access
- **Credential rotation**
- **Least privilege** access policies
- **Audit logging** via keeper service

---

## Scalability

### Horizontal Scaling
- **Stateless services**: Scale by adding replicas
- **Worker services**: Scale based on queue depth
- **Database read replicas**: For read-heavy workloads

### Vertical Scaling
- **Resource limits**: CPU and memory per service
- **Auto-scaling**: Based on metrics (HPA)

### Data Partitioning
- **Organization-based**: Data isolated by tenant
- **Time-series**: Data retention policies
- **Sharding**: For high-volume data stores

---

## API Structure

### REST API v2 Endpoints

Base URL: `/restapi/v2`

Key endpoint categories:
- **Organizations**: `/organizations`, `/organizations/{id}`
- **Cloud Accounts**: `/organizations/{org_id}/cloud_accounts`
- **Resources**: `/cloud_resources`, `/cloud_resources/{id}`
- **Employees**: `/organizations/{org_id}/employees`
- **Pools**: `/pools/{id}`, `/organizations/{org_id}/pools`
- **Expenses**: `/pools_expenses/{pool_id}`, `/clouds_expenses/{cloud_id}`
- **Recommendations**: `/recommendations`, `/archived_recommendations`
- **Alerts**: `/organizations/{org_id}/alerts`
- **Assignments**: `/organizations/{org_id}/assignments`
- **Constraints**: `/organizations/{org_id}/constraints`

### GraphQL API

Schema modules:
- **auth**: User and authentication queries/mutations
- **restapi**: Core resource and cost queries
- **keeper**: Event and audit queries
- **slacker**: Slack integration queries

Features:
- **Subscriptions** for real-time updates
- **Batching** for efficient data fetching
- **Type safety** with TypeScript code generation

---

## Key Features

1. **Multi-Cloud Cost Management**
   - Unified view across AWS, Azure, GCP, Alibaba
   - Cross-cloud cost comparison
   - Cloud-agnostic recommendations

2. **Resource Optimization**
   - Right-sizing recommendations
   - Idle resource detection
   - Reserved Instance/Savings Plan optimization

3. **Budget Management**
   - Pool-based budgets
   - Real-time alerts
   - Forecast and trending

4. **Governance & Compliance**
   - Policy enforcement
   - Constraint violations
   - Audit trails

5. **Automation**
   - Power scheduling
   - Resource booking
   - Automated cleanup

6. **Integration**
   - BI platforms (Databricks)
   - Slack notifications
   - Jira issue tracking
   - Calendar sync

7. **ML-Powered Insights**
   - Anomaly detection
   - Cost forecasting
   - Optimization recommendations

---

## Directory Structure Overview

```
intruceptfinops/
├── auth/                          # Authentication service
├── rest_api/                      # Main REST API with 87+ handlers
├── ngui/                          # React frontend + GraphQL server
│   ├── server/                    # Apollo GraphQL server
│   └── ui/                        # React application
├── herald/                        # Email notification service
├── keeper/                        # Event tracking service
├── slacker/                       # Slack integration
├── jira_bus/ & jira_ui/           # Jira integration
├── insider/                       # Resource insights (api+scheduler+worker)
├── metroculus/                    # Metrics processing
├── katara/                        # Report generation
├── gemini/                        # ML optimization
├── risp/                          # RI/SP optimization
├── trapper/                       # Resource metric collection
├── bumischeduler/ & bumiworker/   # Budget management
├── diworker/ & diproxy/           # Data ingestion
├── bi_exporter/                   # BI integration
├── docker_images/                 # CronJob services (30+ observers)
│   ├── resource_discovery/
│   ├── resource_observer/
│   ├── calendar_observer/
│   ├── power_schedule/
│   └── ...
├── tools/                         # Shared libraries
│   ├── cloud_adapter/             # Cloud provider SDKs
│   ├── intruceptfinops_data/             # Data utilities
│   ├── intruceptfinops_exceptions/       # Exception handling
│   └── intruceptfinops_types/            # Type definitions
└── intruceptfinops-deploy/               # Kubernetes deployment
    ├── ansible/                   # Infrastructure as Code
    └── intruceptfinops/                  # Helm charts (74 templates)
```

---

## Service Dependency Matrix

| Service | Depends On |
|---------|------------|
| rest_api | MariaDB, Redis, etcd, RabbitMQ |
| auth | MariaDB, Redis, etcd |
| keeper | MongoDB |
| herald | MariaDB, RabbitMQ |
| insider | MariaDB, RabbitMQ |
| metroculus | MariaDB, InfluxDB, RabbitMQ |
| katara | MongoDB, MinIO, RabbitMQ |
| trapper | InfluxDB, RabbitMQ |
| risp | ClickHouse, MariaDB, RabbitMQ |
| diworker | MariaDB, MongoDB, Cloud Adapters |
| ngui | rest_api, auth, keeper |

---

## Communication Patterns

1. **Synchronous**:
   - HTTP/REST for API calls
   - GraphQL for UI queries
   - gRPC (potential future)

2. **Asynchronous**:
   - RabbitMQ for worker tasks
   - Webhooks for external integrations

3. **Event-Driven**:
   - keeper for event storage
   - herald/slacker for notifications

4. **Scheduled**:
   - CronJobs for periodic tasks
   - Scheduler services for background jobs

---

## Performance Optimization

1. **Caching Strategy**:
   - Redis for API responses
   - Browser caching for static assets
   - GraphQL query caching

2. **Database Optimization**:
   - Indexes on frequently queried fields
   - Query optimization
   - Connection pooling

3. **Asynchronous Processing**:
   - Worker queues for heavy operations
   - Non-blocking I/O with Tornado

4. **Data Aggregation**:
   - Pre-computed aggregates
   - Materialized views
   - Time-series downsampling

---

## Disaster Recovery

1. **Backup Strategy**:
   - Database backups (automated)
   - MinIO object storage replication
   - Configuration backups in etcd

2. **Recovery Procedures**:
   - Database restore procedures
   - Service rollback capabilities
   - Configuration recovery

3. **Monitoring & Alerts**:
   - Service health checks
   - Database replication lag
   - Storage capacity alerts

---

## Future Architecture Considerations

1. **Multi-Region Deployment**:
   - Geographic distribution
   - Data locality compliance
   - Disaster recovery

2. **Microservice Decomposition**:
   - Further service splitting
   - Domain-driven design
   - Service mesh (Istio/Linkerd)

3. **Event Sourcing**:
   - Event store implementation
   - CQRS pattern
   - Event replay capability

4. **Advanced ML/AI**:
   - Enhanced gemini capabilities
   - Predictive analytics
   - Automated remediation

---

## Summary

IntruceptFinOps is a **comprehensive, enterprise-grade FinOps platform** with:

- **60+ microservices** for cost management
- **Multi-cloud support** (AWS, Azure, GCP, Alibaba, K8s, Databricks)
- **Kubernetes-native** deployment
- **Real-time monitoring** and alerting
- **ML-powered** optimization
- **Scalable architecture** with message queues
- **Multi-tenant** design with organization isolation
- **Rich integration** ecosystem (Slack, Jira, BI tools)
- **Comprehensive observability** (metrics, logs, traces)

The architecture is designed for **high availability, scalability, and maintainability** in production environments.