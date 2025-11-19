# Postman Testing Guide - Campus Emergency Alert System API

This guide will help you test all API endpoints using Postman.

## Table of Contents
1. [Setup](#setup)
2. [Environment Variables](#environment-variables)
3. [Testing Flow](#testing-flow)
4. [Authentication Endpoints](#authentication-endpoints)
5. [User Management Endpoints](#user-management-endpoints)
6. [Crime Report Endpoints](#crime-report-endpoints)
7. [SOS Alert Endpoints](#sos-alert-endpoints)
8. [Analytics Endpoints](#analytics-endpoints)
9. [Troubleshooting](#troubleshooting)

---

## Setup

### 1. Start the Backend Server
```bash
npm install
npm run dev
```

The server should start on `http://localhost:5000` (or your configured PORT).

### 2. Create Postman Environment

1. Open Postman
2. Click **Environments** → **Create Environment**
3. Name it: `CEAS Backend`
4. Add these variables:
   - `base_url`: `http://localhost:5000`
   - `token`: (leave empty, will be set automatically)
   - `user_id`: (leave empty, will be set automatically)
   - `admin_token`: (leave empty, for admin testing)
   - `report_id`: (leave empty, will be set after creating a report)
   - `sos_id`: (leave empty, will be set after creating an SOS)

5. Save the environment and select it from the dropdown

---

## Environment Variables

### Base URL
```
{{base_url}} = http://localhost:5000
```

### Authentication Token
After login, copy the token from the response and set it in the environment variable `token`.

---

## Testing Flow

**Recommended testing order:**
1. Signup (create a regular user)
2. Login (get token)
3. Test user profile endpoints
4. Create crime report
5. Create SOS alert
6. Signup admin user (or use admin credentials)
7. Test admin endpoints

---

## Authentication Endpoints

### 1. User Signup
**POST** `{{base_url}}/api/auth/signup`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "phoneNumber": "+1234567890",
  "faculty": "Engineering",
  "department": "Computer Science",
  "registrationNumber": "REG001",
  "campusLocation": "Main Campus - Building A",
  "emergencyContact": {
    "fullName": "Jane Doe",
    "phoneNumber": "+1234567891",
    "address": "123 Main St, City, State"
  }
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Postman Test Script (to auto-save token):**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    if (response.data && response.data.token) {
        pm.environment.set("token", response.data.token);
        pm.environment.set("user_id", response.data._id);
    }
}
```

---

### 2. User Login
**POST** `{{base_url}}/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Postman Test Script:**
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    if (response.data && response.data.token) {
        pm.environment.set("token", response.data.token);
        pm.environment.set("user_id", response.data._id);
    }
}
```

---

## User Management Endpoints

### 3. Get Current User Profile
**GET** `{{base_url}}/api/users/profile`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+1234567890",
    "role": "user",
    "faculty": "Engineering",
    "department": "Computer Science",
    "registrationNumber": "REG001",
    "campusLocation": "Main Campus - Building A",
    "emergencyContact": {
      "fullName": "Jane Doe",
      "phoneNumber": "+1234567891",
      "address": "123 Main St, City, State"
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 4. Update User Profile
**PUT** `{{base_url}}/api/users/profile`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phoneNumber": "+1234567899",
  "campusLocation": "Main Campus - Building B",
  "emergencyContact": {
    "fullName": "Jane Smith",
    "phoneNumber": "+1234567892",
    "address": "456 Oak Ave, City, State"
  }
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "John",
    "lastName": "Smith",
    ...
  }
}
```

---

### 5. Get User Activity (SOS Alerts and Crime Reports)
**GET** `{{base_url}}/api/users/profile/activity`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "reports": {
      "stats": {
        "total": 5,
        "pending": 2,
        "admitted": 1,
        "in_progress": 1,
        "resolved": 1
      },
      "data": [
        {
          "_id": "...",
          "userId": {
            "_id": "...",
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com",
            "registrationNumber": "REG001"
          },
          "crimeType": "Theft",
          "location": "Library - Second Floor",
          "status": "pending",
          "createdAt": "2024-01-15T14:30:00.000Z",
          ...
        },
        ...
      ]
    },
    "sosAlerts": {
      "stats": {
        "total": 3,
        "pending": 1,
        "in_progress": 0,
        "resolved": 2
      },
      "data": [
        {
          "_id": "...",
          "userId": {
            "_id": "...",
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com",
            "phoneNumber": "+1234567890",
            "registrationNumber": "REG001",
            "emergencyContact": {
              "fullName": "Jane Doe",
              "phoneNumber": "+1234567891",
              "address": "123 Main St"
            }
          },
          "location": {
            "latitude": 40.7128,
            "longitude": -74.0060,
            "address": "Main Campus - Building A"
          },
          "status": "pending",
          "createdAt": "2024-01-15T14:30:00.000Z",
          ...
        },
        ...
      ]
    },
    "summary": {
      "totalReports": 5,
      "totalSOSAlerts": 3,
      "totalActivity": 8
    }
  }
}
```

**Note:** This endpoint returns both SOS alerts and crime reports for the authenticated user in a single request. It includes statistics for each category and a summary of total activity.

---

### 6. Get All Users (Admin Only)
**GET** `{{base_url}}/api/users`

**Query Parameters (Optional):**
```
?search=john
```

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "...",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "role": "user",
      ...
    },
    ...
  ]
}
```

---

### 6. Get User By ID (Admin Only)
**GET** `{{base_url}}/api/users/{{user_id}}`

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "John",
    "lastName": "Doe",
    ...
  }
}
```

---

### 9. Create Admin User (Admin Only)
**POST** `{{base_url}}/api/users/admin`

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@example.com",
  "password": "admin123",
  "phoneNumber": "+1234567890",
  "faculty": "Administration",
  "department": "Security",
  "registrationNumber": "ADMIN001",
  "campusLocation": "Admin Building",
  "emergencyContact": {
    "fullName": "Emergency Contact",
    "phoneNumber": "+1234567891",
    "address": "123 Admin St"
  },
  "role": "admin"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "Admin",
    "lastName": "User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

---

## Crime Report Endpoints

### 10. Create Crime Report
**POST** `{{base_url}}/api/reports`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "crimeType": "Theft",
  "location": "Library - Second Floor",
  "date": "2024-01-15",
  "time": "14:30",
  "description": "Laptop was stolen from the study area",
  "isAnonymous": false,
  "evidence": [
    "https://example.com/evidence1.jpg",
    "https://example.com/evidence2.jpg"
  ]
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userId": "...",
    "crimeType": "Theft",
    "location": "Library - Second Floor",
    "date": "2024-01-15T00:00:00.000Z",
    "time": "14:30",
    "description": "Laptop was stolen from the study area",
    "isAnonymous": false,
    "evidence": ["https://example.com/evidence1.jpg"],
    "status": "pending",
    "adminNotes": "",
    "createdAt": "2024-01-15T14:30:00.000Z",
    "updatedAt": "2024-01-15T14:30:00.000Z"
  }
}
```

**Postman Test Script:**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    if (response.data && response.data._id) {
        pm.environment.set("report_id", response.data._id);
    }
}
```

---

### 11. Get All Reports
**GET** `{{base_url}}/api/reports`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "...",
      "userId": {
        "_id": "...",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "registrationNumber": "REG001"
      },
      "crimeType": "Theft",
      "location": "Library - Second Floor",
      "status": "pending",
      ...
    },
    ...
  ]
}
```

**Note:** Regular users only see their own reports. Admins see all reports.

---

### 12. Get Specific Report
**GET** `{{base_url}}/api/reports/{{report_id}}`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userId": {...},
    "crimeType": "Theft",
    "location": "Library - Second Floor",
    ...
  }
}
```

---

### 13. Update Report Status (Admin Only)
**PUT** `{{base_url}}/api/reports/{{report_id}}/status`

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "status": "in_progress",
  "adminNotes": "Investigating the incident. Security team dispatched."
}
```

**Valid Status Values:**
- `pending`
- `admitted`
- `in_progress`
- `resolved`

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "status": "in_progress",
    "adminNotes": "Investigating the incident. Security team dispatched.",
    ...
  }
}
```

---

### 14. Delete Report (Admin Only)
**DELETE** `{{base_url}}/api/reports/{{report_id}}`

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Report deleted successfully"
}
```

---

## SOS Alert Endpoints

### 15. Send SOS Alert
**POST** `{{base_url}}/api/sos`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060,
    "address": "Main Campus - Building A, Room 101"
  }
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userId": {
      "_id": "...",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "phoneNumber": "+1234567890",
      "registrationNumber": "REG001",
      "emergencyContact": {
        "fullName": "Jane Doe",
        "phoneNumber": "+1234567891",
        "address": "123 Main St"
      }
    },
    "location": {
      "latitude": 40.7128,
      "longitude": -74.0060,
      "address": "Main Campus - Building A, Room 101"
    },
    "status": "pending",
    "createdAt": "2024-01-15T14:30:00.000Z"
  }
}
```

**Postman Test Script:**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    if (response.data && response.data._id) {
        pm.environment.set("sos_id", response.data._id);
    }
}
```

**Note:** This endpoint emits a Socket.io event `newSOS` that admins can listen to in real-time.

---

### 16. Get All SOS Alerts
**GET** `{{base_url}}/api/sos`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "...",
      "userId": {...},
      "location": {...},
      "status": "pending",
      ...
    },
    ...
  ]
}
```

**Note:** Regular users only see their own SOS alerts. Admins see all alerts.

---

### 17. Get Specific SOS Alert
**GET** `{{base_url}}/api/sos/{{sos_id}}`

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userId": {...},
    "location": {...},
    "status": "pending",
    ...
  }
}
```

---

### 18. Update SOS Status (Admin Only)
**PUT** `{{base_url}}/api/sos/{{sos_id}}/status`

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "status": "resolved",
  "resolvedNotes": "Security team arrived and assisted the user. Situation resolved."
}
```

**Valid Status Values:**
- `pending`
- `in_progress`
- `resolved`

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "status": "resolved",
    "resolvedBy": {
      "_id": "...",
      "firstName": "Admin",
      "lastName": "User",
      "email": "admin@example.com"
    },
    "resolvedNotes": "Security team arrived and assisted the user. Situation resolved.",
    "resolvedAt": "2024-01-15T15:00:00.000Z",
    ...
  }
}
```

**Note:** This endpoint emits a Socket.io event `sosStatusUpdate` for real-time updates.

---

## Analytics Endpoints (Admin Only)

### 19. Get Dashboard Overview
**GET** `{{base_url}}/api/analytics/overview`

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "totalUsers": 150,
    "reports": {
      "total": 45,
      "pending": 10,
      "admitted": 5,
      "in_progress": 15,
      "resolved": 15
    },
    "sos": {
      "monthly": 8,
      "pending": 2,
      "in_progress": 1,
      "resolved": 5,
      "total": 8
    }
  }
}
```

---

### 20. Get Reports Analytics
**GET** `{{base_url}}/api/analytics/reports`

**Query Parameters (Optional):**
```
?month=1&year=2024
```

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "crimeTypes": [
      {
        "_id": "Theft",
        "count": 15
      },
      {
        "_id": "Vandalism",
        "count": 10
      },
      ...
    ],
    "reportsByStatus": [
      {
        "_id": "pending",
        "count": 10
      },
      ...
    ],
    "monthlyReports": [
      {
        "_id": {
          "year": 2024,
          "month": 1
        },
        "count": 15
      },
      ...
    ],
    "locationHotspots": [
      {
        "_id": "Library - Second Floor",
        "count": 8
      },
      ...
    ]
  }
}
```

---

### 21. Get SOS Analytics
**GET** `{{base_url}}/api/analytics/sos`

**Query Parameters (Optional):**
```
?month=1&year=2024
```

**Headers:**
```
Authorization: Bearer {{admin_token}}
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "sosByStatus": [
      {
        "_id": "pending",
        "count": 2
      },
      ...
    ],
    "monthlySOS": [
      {
        "_id": {
          "year": 2024,
          "month": 1
        },
        "count": 8
      },
      ...
    ],
    "averageResponseTime": 15,
    "totalResolved": 5
  }
}
```

**Note:** `averageResponseTime` is in minutes.

---

## Troubleshooting

### Common Issues

#### 1. **401 Unauthorized**
- **Problem:** Missing or invalid token
- **Solution:** 
  - Make sure you've logged in and copied the token
  - Check that the `Authorization` header is set to `Bearer {{token}}`
  - Verify the token hasn't expired (tokens expire after 30 days)

#### 2. **403 Forbidden**
- **Problem:** Insufficient permissions (not admin)
- **Solution:** 
  - Use an admin account token
  - Check that the user role is `admin` or `super_admin`

#### 3. **404 Not Found**
- **Problem:** Invalid endpoint URL or ID
- **Solution:** 
  - Verify the endpoint URL is correct
  - Check that IDs (user_id, report_id, sos_id) are valid MongoDB ObjectIds

#### 4. **400 Bad Request**
- **Problem:** Invalid request body or missing required fields
- **Solution:** 
  - Check the request body matches the expected format
  - Verify all required fields are present
  - Check data types (dates, numbers, etc.)

#### 5. **500 Server Error**
- **Problem:** Server-side error
- **Solution:** 
  - Check server logs
  - Verify MongoDB connection
  - Check environment variables are set correctly

#### 6. **Connection Refused**
- **Problem:** Server not running
- **Solution:** 
  - Start the server: `npm run dev`
  - Verify the PORT matches your environment variable
  - Check firewall settings

### Testing Tips

1. **Use Collection Variables:** Create a Postman Collection and set collection-level variables for easier management

2. **Save Responses:** Use Postman's "Save Response" feature to save example responses for documentation

3. **Test Scripts:** Add test scripts to automatically extract and save IDs and tokens

4. **Environment Switching:** Create multiple environments (Development, Production) for different stages

5. **Pre-request Scripts:** Use pre-request scripts to automatically set headers or generate test data

### Example Pre-request Script (Auto-set Authorization Header)
```javascript
// Automatically set Authorization header if token exists
const token = pm.environment.get("token");
if (token) {
    pm.request.headers.add({
        key: "Authorization",
        value: "Bearer " + token
    });
}
```

---

## Postman Collection Import

You can create a Postman Collection JSON file with all these endpoints. Here's a template structure:

```json
{
  "info": {
    "name": "CEAS Backend API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Authentication",
      "item": [
        {
          "name": "Signup",
          "request": {
            "method": "POST",
            "header": [],
            "body": {},
            "url": {
              "raw": "{{base_url}}/api/auth/signup",
              "host": ["{{base_url}}"],
              "path": ["api", "auth", "signup"]
            }
          }
        }
      ]
    }
  ]
}
```

---

## Quick Reference

### Base URL
```
http://localhost:5000
```

### Required Headers
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

### Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

**Happy Testing! 🚀**

