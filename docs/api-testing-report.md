# Day 19 – Manual API Testing and QA

**Project:** SupportDesk  
**Branch:** feat/api-testing  
**Tool Used:** Postman Desktop  
**API Base URL:** http://localhost:5556  
**Environment:** SupportDesk - Day 19 Local

## Work Completed

I tested the existing SupportDesk APIs manually using Postman. I checked the response status codes, response data, validation errors and user permissions.

I used Admin and Customer accounts to check authentication and role-based access control.

## Test Cases

| Test ID | Test Name | Expected Status |
|---|---|---|
| TC-01 | Health Check | 200 |
| TC-02 | Get Tickets - No Token | 401 |
| TC-03 | Get Tickets - Invalid Token | 401 |
| TC-04 | Admin Login | 200 |
| TC-05 | Login Rate Limiting | 429 |
| TC-06 | Get All Users | 200 |
| TC-07 | Get Assignable Agents | 200 |
| TC-08 | Create Test User | 201 |
| TC-09 | Update Test User | 200 |
| TC-10 | Delete Test User | 200 |
| TC-11 | Delete Nonexistent User | 404 |
| TC-12 | Create Test Ticket | 201 |
| TC-13 | Get Test Ticket | 200 |
| TC-14 | Update Test Ticket Status | 200 |
| TC-15 | Update Ticket Priority | 200 |
| TC-16 | Invalid Ticket Status | 400 |
| TC-17 | Invalid Ticket Priority | 400 |
| TC-18 | Create Ticket - Missing Field | 400 |
| TC-19 | Create Ticket - Invalid Email | 400 |
| TC-20 | Get Tickets - Pagination | 200 |
| TC-21 | Get Tickets - Status Filter | 200 |
| TC-22 | Get Tickets - Priority Filter | 200 |
| TC-23 | Invalid Pagination | 400 |
| TC-24 | Get Nonexistent Ticket | 404 |
| TC-25 | Add Test Comment | 201 |
| TC-26 | Get Ticket Comments | 200 |
| TC-27 | Add Empty Comment | 400 |
| TC-28 | Register Test Customer | 201 |
| TC-29 | Login Test Customer | 200 |
| TC-30 | Customer Access Users | 403 |
| TC-31 | Customer Access Other Ticket | 404 |
| TC-32 | Customer Get Own Tickets | 200 |

## Test Data Used

- Ticket ID: TKT-om1
- Ticket Name: API Test
- Initial Status: Open
- Updated Status: Pending
- Initial Priority: Medium
- Updated Priority: High
- Comment: API testing comment.
- Test User Role: Customer

## Testing Results

- Total test cases: 32
- Executed / reported completed: 32
- Confirmed final failures: 0
- Confirmed backend bugs: 0

Some results were verified through Postman screenshots and others through manual response checks and completion confirmation.

## Issues Faced During Testing

1. The Admin JWT token expired during ticket testing. I generated a new token and continued testing.
2. Customer login initially returned a 401 error. After correcting the login credentials, I received a 200 OK response.
3. Postman detected a secret during collection export.
4. I removed hardcoded passwords and replaced them with environment variables.
5. Some old Postman requests were using port 5000. These were identified as legacy requests.

## Postman Files

- SupportDesk-Day19-Final.postman_collection.json
- SupportDesk-Day19.postman_environment.json

The environment export does not contain actual passwords or JWT tokens.

## Conclusion

I completed manual testing of the SupportDesk Authentication, Users, Tickets and Comments APIs. I also checked input validation, pagination, filtering and customer access restrictions.

No confirmed backend bugs were found during the tested scenarios. The organized collection has not been rerun as a complete suite after export.

No backend code, Docker configuration, database configuration or project ports were changed.
