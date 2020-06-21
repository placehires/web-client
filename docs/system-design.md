# <a name="machii-system-design"></a>Matchii System Design 

## <a name="document-control"></a>Document Control

Draft (v1)

#### Authors:

- Hoang Nguyen (<me@hoangbn.com>)

#### Content:

  * [1. Introduction](#introduction)
    + [1.1 Purpose of the System](#purpose-of-the-system)
    + [1.2 Audience](#audience)
  * [2. Use Cases](#use-cases)
    + [2.1 Actors](#actors)
      - [2.1.1 Applicant User](#applicant-user)
      - [2.1.2 Recruiter User](#recruiter-user)
      - [2.1.3 Administrative User](#adminstrative-user)
      - [2.1.3 System Under Design](#system-under-design)
	+ [2.2 Diagrams](#diagrams)
      - [2.2.1 Public User](#public-user)
      - [2.2.2 Recruiter User](#recruiter-user)
  * [3. System Architecture](#system-architecture)
    + [3.1 Overview](#overview)
    + [3.2 Architecture Diagram](#architecture-diagram)
    + [3.3 Layered Architecture Diagram](#layered-architecture-diagram)
  * [4. Database Design](#database-design)
  * [5. Main Dependencies](#main-dependencies)

## <a name="introduction"></a>1. Introduction

### <a name="purpose-of-the-system"></a>1.1 Purpose of the System

Matchii is a platform that will allow applicants to apply to multiple jobs with one application that includes their profile, and a questionnaire that accesses their qualities. It will allow them to compete with others through their personality. Recruiters also benefit from this process because they get applicants that match their culture.

### 1.2 <a name="audience"></a>Audience

This document is intended to be technical, and is intended to give developers a high-level overview of the whole system from the front to back.

## 2. <a name="use-cases"></a>Use Cases

### 2.1 <a name="actors"></a>Actors

#### 2.1.1 <a name="applicant-user"></a>Applicant User

The Applicant User is a user who wants to find restaurants and jobs that match their personality.

#### 2.1.2 <a name="recruiter-user"></a>Recruiter User

The Recruiter User is a user who wants to represent their company and find new emplyees.

#### 2.1.3 <a name="administrative-user"></a>Administrative User

The Administrative User is a user who administers the system by overseeing accounts creation and administration.

#### 2.1.4 <a name="system-under-design"></a>System Under Design

The System Under Design is the Matchii System that is being created. This actor represents the system and the actions that it takes.

### 2.2 <a name="diagrams"></a>Diagrams

### 2.2.1 <a name="public-user"></a>Public User (Applicant User + Recruiter User)
![](https://i.imgur.com/ULSHc8b.png)

### 2.2.2 <a name="administrative-user"></a>Administrative User
![](https://i.imgur.com/pJ4eJQZ.png)

## 3. <a name="system-architecture"></a>System Architecture

### <a name="overview"></a>3.1 Overview

The software will be developed using Client-Service architecture with the server being developed as a Monotholic application. The following are the main reasons for this:

- **Fast and easy development**. This is important since we're trying to create an MVP as soon as possible and the number of developers working on the project is small.

- **Multiple clients support**. We will most likely need to develop mobile applications (iOS and Android) in near future. Client-Service architechure is perfect for this.

### 3.2 <a name="architecture-diagram"></a>Architecture Diagram
![](https://i.imgur.com/AZ7smhg.png)

### 3.3 <a name="layered-architecture-diagram"></a>Layered Architecture Diagram
![](https://i.imgur.com/wHRSOBm.png)


## 4. <a name="database-design"></a>Database Design

To be added

## 5. <a name="main-dependencies"></a>Main Dependencies

### Frontend:

- Gatsby
- React
- Typescript
- GraphQL (Apollo Client)
- Material-UI

### Backend:

- Express
- NodeJS
- Typescript
- GraphQL (Apollo Server)
- Firebase (Authentication and Storage)
- MongoDB (with Mongoose)
- Redis (for background job queue)
