# Week 4 Learning Review - SupportDesk

## 1. Manual vs Automated API Testing
Manual testing involves sending API requests individually and checking responses.
Automated testing uses scripts to validate responses automatically, saving time and improving consistency.

## 2. Pre-request and Post-response Scripts
Pre-request scripts prepare dynamic values before sending API requests.
Post-response scripts validate status codes, response data, response time, and error codes.

## 3. Assertions
Assertions verify whether the actual API response matches the expected result.
The SupportDesk collection contains 158 automated test checks across 34 requests.

## 4. Environment Variables
Environment variables store reusable values such as the base URL, authentication tokens, user IDs, and ticket IDs.
Actual credentials are not stored in the committed environment template.

## 5. Dynamic Request Chaining
Responses from earlier requests provide values for subsequent requests.

Workflow:
Login -> Create Ticket -> Capture Ticket ID -> Get Ticket -> Update Ticket -> Add Comment -> Get Comments.

## 6. Postman Runner vs Newman
Postman Runner executes collections through the Postman interface.
Newman executes collections through the command line and supports automated reporting.

## 7. Failure Investigation
The initial Postman run encountered token-related failures.
Using a clean environment resolved the issue.

The first Newman run encountered HTTP 429 due to the existing login rate limit.
Customer authentication failed, causing dependent RBAC assertions to fail.
The second Newman run passed without changing backend security rules or assertions.

## 8. Testing Results

| Testing Method | Passed | Failed |
|---|---:|---:|
| Postman Runner - Final Run | 158 | 0 |
| Newman - First Run | 148 | 10 |
| Newman - Second Run | 158 | 0 |

Newman execution duration: 4.8 seconds.
Average response time: 59 milliseconds.
HTML report generated successfully.

## 9. Security and Cleanup
Runtime credentials were supplied separately from the tracked environment.
Initial report checks found no admin email, admin password, JWT token, or Gemini API key.
Temporary managed test users were deleted through the supported API.
Generated test tickets and comments remain because ticket deletion is not supported.

## 10. Rate Limit Testing
HTTP 429 was observed, confirming that login throttling was active.
The isolated six-request rate limit retest passed successfully. The first five requests returned HTTP 401 INVALID_CREDENTIALS, and the sixth request returned HTTP 429 TOO_MANY_REQUESTS. All six checks passed without changing backend security configuration.

## Conclusion
I learned how to automate API testing, manage dynamic variables, validate API responses, investigate failures, execute Newman collections, and generate HTML test reports.

