# Changelog
All notable changes to this project will be documented in this file.
## Version [1.2.57] - resed verify mail issue fixed
**P.R Raised by** : shubh404-SE on **Date** : 2026-12-23

### changed
  - fixed reset verify mail issue, now user can reset his email verification link.
---
## Version [1.2.56] - bussiness logo public
**P.R Raised by** : shubh404-SE on **Date** : 2026-12-19

### changed 
  - added bussiness logic route in public.
---
## Version [1.2.55] - Api to get bussiness details by slug
**P.R Raised by** : shubh404-SE on **Date** : 2026-12-14

### Added
  - added a new api to get bussiness details by slug for login page.
---
## Version [1.2.54] - content pdf highlight version 2
**P.R Raised by** : shubh404-SE on **Date** : 2026-12-10

### Added
  - added a new feature to store content pdf highlight data in db, now user can highlight text in pdf and it will be stored in db and user can see his highlights when he open the pdf again. this is version 2 of content pdf highlight feature
## Version [1.2.53] - content pdf highlight data store in db
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-28

### Added
  - added a new feature to store content pdf highlight data in db, now user can highlight text in pdf and it will be stored in db and user can see his highlights when he open the pdf again.
---
## Version [1.2.52] - APP_ENV variable added to env files
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-23

### Added
  - added a new env variable `APP_ENV` to env files, this variable will be used to identify the environment of the application.
---
## Version [1.2.51] - fixed stream content issue
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-17

### Fixed
  - fixed issue in stream content api, now user can stream content without any issue.
---
## Version [1.2.50] - verify email on signup
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-03

### Added
  - added a new feature to verify email on signup, now user will get a verification email on signup and he need to verify his email before login. also added resend api for expired links.
---
## Version [1.2.49] - Multiple upload content
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-13

### Changed
  - added a new feature in upload content to upload multiple files at once.
---
## Version [1.2.48] - content download button setting ad force logout on multiple session
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-14

### changed
  - added a new setting in business setting to show/hide content download button, configure `SHOW_CONTENT_DOWNLOAD_BUTTON` in env file.
  - added a new feature to force logout user on multiple session login.

## Version [1.2.47] - email template icon fixed
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-04

### Changed
  - fixed email template icon issue, now email template will show proper icon in email.
---
## Version [1.2.46] - mail cc and bcc added
**P.R Raised by** : shubh404-SE on **Date** : 2026-11-04

### added
  - added cc and bcc in mail sending for bussiness signup notification, configure `BUSINESS_SIGNUP_NOTIFICATION_CC` and `BUSINESS_SIGNUP_NOTIFICATION_BCC` in env file.
---
## Version [1.2.45] - SMTP mail via nodemailer
**P.R Raised by** : shubh404-SE on **Date** : 2026-10-30

### Changed
  - replaced Gmail API (OAuth2) mail sending with SMTP via nodemailer (Hostinger). Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM_NAME`, `MAIL_FROM_EMAIL`.

### Removed
  - removed `GMAIL_*` env variables, `google-auth-library` dependency and `scripts/getGmailRefreshToken.ts`.
---
## Version [1.2.44] - Updated readme for gmail api setup
**P.R Raised by** : shubh404-SE on **Date** : 2026-10-30

### Changed
  - updated readme for gmail api setup, added more error and solution in readme.
## Version [1.2.43] - subjective test paper
**P.R Raised by** : shubh404-SE on **Date** : 2026-10-06

### Added
  - added new subjective test table and api end points for admin/teacher/student to create and attempt subjective test and get result of subjective test.
---
## Version [1.2.42] - Single Session Login
**P.R Raised by** : shubh404-SE on **Date** : 2026-09-27

### Added
  - added a new feature to restrict user to login in one place only, if user try to login in another place then it will show error message "You're already logged in on another device or browser. Please log out there first, or wait for that session to expire before signing in again."
---
## Version [1.2.41] - email template improved
**P.R Raised by** : shubh404-SE on **Date** : 2026-09-27

### Changed
  - email template improved for better look and feel.
---
## Version [1.2.40] - restrict batch detail access from unknown user
**P.R Raised by** : shubh404-SE on **Date** : 2026-09-25

### Fixed
  - fixed issue in batch detail api, now only student and teacher of that batch can access the batch details.
---
## Version [1.2.39] - notify bussiness when it is on hold by superadmin
**P.R Raised by** : shubh404-SE on **Date** : 2026-09-25

### Added
  - added a new logic to notify bussiness when it is on hold by superadmin, this will send email to bussiness admin.
---
## Version [1.2.38] - superadmin cookie modification for workspace access
**P.R Raised by** : shubh404-SE on **Date** : 2026-09-11

### Changes
  - superadmin cookie modified to admin of a bussiness so he can access that bussiness.
---
## Version [1.2.37] - Mail notification on new bussiness signup
**P.R Raised by** : shubh404-SE on **Date** : 2026-09-09

### Added
  - add gmail service to send email on every bussiness signup
---
## Version [1.2.36] - BusinessSuspendedError responce updated
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-25

### Changed
  - updated BusinessSuspendedError responce to include action and reason, now frontend can show proper message to user.
## Version [1.2.35] - Super admin Flow
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-21

### Added
  - added super admin flow to manage all business, 
  - super admin can pause/resume or delete any business,
  - created apis to get bussiness list, get business details, pause/resume business, delete business.
---
## Version [1.2.34] - Batch Thumbnail added
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-19

### Added
  - in batch added thumbnail picture from course.
---
## Version [1.2.33] - Common Error Handling for code improvment
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-18

### Fixed
  - added a common error handler to handle all errors in one place, 
  - this will improve code quality and reduce code duplication.
---
## Version [1.2.32] - Guest user Self enroll Bug
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-14

### Fixed
  - fixed cross db issue in guest user self enroll api, now guest user can enroll in free batches.
---
## Version [1.2.31] - Guest user Flow
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-12

### Added
  - added guest user register method in existing bussiness signup flow.
  - added a new api to get all batches along with their course price to show guest users.
  - added a new api to enroll in free batches.
---
## Version [1.2.30] - Database migration Issue Fix
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-10

### Fixed
  - fixed issue in migration script for new tenant, now we will use prisma migrate and db:setup command to setup new tenant in DB.
--- 
## Version [1.2.29] - Price tag for course
**P.R Raised by** : shubh404-SE on **Date** : 2026-08-01

### Added
  - added a new field in course to add price tag for course.
---
## Version [1.2.28] - migration script for new tenant
**P.R Raised by** : shubh404-SE on **Date** : 2026-07-29

### Added
  - added a new migration script to create new tenant in DB, this script will create new schema for new tenant and also add default data in that schema.
---
## Version [1.2.27] - seprate schema for new signup business
**P.R Raised by** : shubh404-SE on **Date** : 2026-06-17

### Added
  - added new DB schema flow for business signup, now we have separate schema for businesses and public
## Version [1.2.26] - course thumbnail feature
**P.R Raised by** : shubh404-SE on **Date** : 2026-6-27

### Change
  - added a new field in course to add thumbnail picture
---
## Version [1.2.25] - Refresh token expiry time updated + exam test update rule
**P.R Raised by** : shubh404-SE on **Date** : 2026-6-26

### Changed 
  - Refresh token time upddated to 1 hour,
  - exam test won't updated once exam start.
---
## Version [1.2.24] - Bulk import questions with doc/excel
**P.R Raised by** : shubh404-SE on **Date** : 2026-04-23

### Added
  - Implimented apis to import questions directly from doc and excel.
  - used `officeparser` to parse doc and excel files and extract all required fields for a question. 
  - providing a preview api to see parsed questions before adding.
---
## Version [1.2.23] - added exam in responce of student dashboard api
**P.R Raised by** : shubh404-SE on **Date** : 2026-06-19

### Changes
  - added exam details in responce of student dashboard api, now student can see their upcoming exam details in dashboard.

## Version [1.2.22] - 10 digit number validation
**P.R Raised by** : shubh404-SE on **Date** : 2026-06-13

### Changed
  - Validation added in for mobile numbers.
  - added `ol` html tag in sanitize config to support roman list 
## Version [1.2.21] - editor image upload api 
**P.R Raised by** : shubh404-SE on **Date** : 2026-06-09

### Changed
  - made 2 new api endpoints to upload or remove editor image.
---
## Version [1.2.20] - profile setting permission 
**P.R Raised by** : shubh404-SE on **Date** : 2026-06-02

### Changed
  - permission check for profile setting api, teacher and student can create their own profile from settings.
---
## Version [1.2.19] - test analytics question text instead of question id
**P.R Raised by** : shubh404-SE on
**Date** : 2026-06-02

### Changed
  - updated test analytics to check question text instead of question id,
---
## Version [1.2.18] - subject optional for test and content
**Date** : 2026-05-29

### Changed
  - subject field  is now optional for test and content.
  - removed duplicte "already exists" stetment in error message.

## Version [1.2.17] - Test guards, hierarchy filters, and exam-delete visibility
**Date** : 2026-05-26

### Added
  - Shared hierarchy filters in `src/constants/hierarchyFilters.ts` for consistent parent-chain checks.
  - `assertCanModifyTestQuestions` in `src/utils/test.utils.ts` to block create/update/delete of test questions after any student attempt exists (practice and exam tests).

### Changed
  - used hierarchyFilters in all repo to add parent active chain checks.
---
## Version [1.2.16] - Readme file updated
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-27

### Changed
  - `Readme.md` updated

## Version [1.2.15] - UAT cookie domain added
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-21
### Changed
  - updated uat config file to add cookie domain.
---
## Version [1.2.14] - UAT frontend url for COPS
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-21
### Changed
  - updated uat config file for frontend url for cops.
---
## Version [1.2.13] - Announcement access fixes + profile response improvements
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-15
### Changed
  - fixed announcement access by ID for teacher/student to enforce audience visibility, active window, and batch/course target membership.
  - fixed announcement realtime delivery mismatch by securing announcement detail fetch path used by socket flow.
  - added shared controller error handler utility and applied it in announcement controller catch blocks.
  - added `profilePicture` in student/teacher profile API user payload by updating shared user select and mappers.
---
## Version [1.2.12] - UAT config update for cross-origin requests
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-10
### Changed
  - updated uat config file for `COOKIE_SAME_SITE=none` for cross-origin requests.
---
## Version [1.2.11] - Test module controller test cases fixed
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-08

### Changed
  - fixed test cases for test module controller, Added a check to 

## Version [1.2.10] - Profile picture filed added in responce
**P.R Raised by** : dpsingh-SE on **Date** : 2026-05-08
### Changed
  - add uat config file.
---------------------------------------------------------------

---
## Version [1.2.9] - Profile picture filed added in responce
**P.R Raised by** : shubh404-SE on **Date** : 2026-05-05
### Changed
  - added profile picture field in response of get profile api.
---
## Version [1.2.8] - Announcements Module + Websocket Integration
**P.R Raised by** : shubh404-SE on **Date** : 2026-04-10

### Added
  - implimented announcement service logic + updated announcement schema
  - implimented websockets to get announcements in real time.
---
## Version [1.2.7] - Settings Profile API
**P.R raised by**  : Shubh404-SE 
**Date** : 2026-04-21

### Added
  - Added 2 new apis to get and edit profile of a user.
  - added feature to upload profile photo and logo
--- 
## Version [1.2.6] - Student Management API
**P.R raised by**  : Shubh404-SE 
**Date** : 2026-04-21

### Added
- **Student Management API**: Introduced full lifecycle management for student profiles with strict authorization and validation.
  - **Create Student Profile**:
    - `POST /api/teachers/profile`
    - Admin-only creation with business ownership validation.
    - Supports professional and personal details with nested DTO validation.
  - **Get Student Profile**:
    - `GET /api/teachers/:teacherId`
    - Accessible to Admins and authorized business users.
  - **Update Student Profile**:
    - `PUT /api/teachers/:teacherId`
    - Supports partial updates for professional details, personal details, and status.

- **DTOs**:
  - Added `CreateStudentDto` and `UpdateStudentDto`
- **Service Layer**:
- **Controller Layer**
- **Authorization & Validation**:
---
## Version [1.2.5] - Teacher resticted to his own test only
**P.R Raised by** : shubh404-SE on **Date** : 2026-04-08

### Changed
  - Teacher can only access/delete/edit tests created by them.
---
## Version [1.2.4] - Multi language support in test module
**P.R Raised by** : shubh404-SE on **Date** : 2026-04-07

### Added
  - support multi language in test module, added language field in test module.
  - Student can select language before start test, and test will be in selected language.
---
## Version [1.2.3] - updated sanitizeconfig 
**P.R raised by**  : Shubh404-SE on **Date** : 2026-04-06

### Changed
  - Allowed extra tags and attributes in sanitize config to support rich text content.

---
## Version [1.2.2] - Add Subject to Test + sanitized content 
**P.R raised by**  : Shubh404-SE on **Date** : 2026-04-03

### Changed
  - tests schema updated with subjectId.
  - tests dto updated for subjectId and subjectName.
  - sanitized content for test question and explanations to prevent XSS.
---
## Version [1.2.1] - Add Subject to Content 
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-25

### Added
  - `/business/subject/all` api to get all subject according to the user role and their batches.
### Changed
  - Updated content schema to add subjectId as well.

---
## Version [1.2.0] - LMS Test Module (Practice & Exam Tests)
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-22

### Added
- **Practice Test API**: Full lifecycle management for practice tests under a batch.
  - `POST /api/business/:businessId/practice-tests` — Create practice test
  - `GET /api/business/:businessId/practice-tests` — List practice tests
  - `GET /api/business/:businessId/practice-tests/:testId` — Get single test (includes questions for ADMIN/TEACHER)
  - `PUT /api/business/:businessId/practice-tests/:testId` — Update practice test
  - `DELETE /api/business/:businessId/practice-tests/:testId` — Delete practice test
  - `PUT /api/business/:businessId/practice-tests/:testId/publish` — Publish practice test
  - `GET /api/business/:businessId/practice-tests/:testId/questions` — List questions
  - `POST /api/business/:businessId/practice-tests/:testId/questions` — Add question
  - `PUT /api/business/:businessId/practice-tests/:testId/questions/:questionId` — Update question
  - `DELETE /api/business/:businessId/practice-tests/:testId/questions/:questionId` — Delete question
- **Exam Test API**: Full lifecycle management for exam-linked tests.
  - Same CRUD, questions, and publish routes under `/api/business/:businessId/exam-tests`
- **Test Attempt API**: Student attempt/submit flow for both test types.
- **Question Types Supported**: MCQ (single/multiple), TRUE_FALSE, NUMERICAL, TEXT
- **Scoring**: Auto-scoring on submit with partial credit support for multi-select MCQ

### Tests
- **Unit** (`tests/unit/controllers/testModule.controller.test.ts`): 53 tests covering PracticeTest and ExamTest controllers (CRUD, questions, publish) and TestAttempt controller (start, get, submit).
- **Integration** (`tests/integration/routes/test-module.routes.test.ts`): 77 tests covering full practice + exam test routes including questions, publish, and all attempt flows.
- **Auth middleware** (`tests/unit/middlewares/auth.middleware.test.ts`): Updated to use `ck_access_token` cookie instead of Bearer token.
- **Auth routes** (`tests/integration/routes/auth.routes.test.ts`): Rewritten to use httpOnly cookies (`ck_access_token` / `ck_refresh_token`); added `cookieParser` to test app.

---
## Version [1.1.27] - user allowed in multiple business
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-17

### Changed
  - Email is unique in all business, can't register with existing email.

---
## Version [1.1.26] - Slug check API
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-12

### Added
  - added a new api to check if slug already exist or not.
---
## Version [1.1.25] - Student count for each batch card
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-12

### Changes
  - updated Query to get student count for each batch.

---
## Version [1.1.24] - Student count for each batch in teacher dashboard
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-11

### Changes
  - Improved teacher Dashboard data to get student count for every batch.

---
## Version [1.1.23] - Restrict teacher edit/delete to admin or same teacher
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-05

### Change
  - Updated middleware logic to check content uploadBy with access use-id.
  - updated edit/delete service to check correct teacher to give access.
  - updated teacher dashboard content to show only their content count.
---
## Version [1.1.22] - CK-87 Cookie Auth Integration
**P.R raised by**  : Shubh404-SE
**Date** : 2026-02-27

### Added
- **Cookie Auth Utilities**:
  - Centralized cookie helpers in `src/utils/authCookies.ts` for:  
    - Cookie behavior is now fully driven by `config.cookies`
    - setting auth cookies, clearing auth cookies, reading access/refresh cookies from requests
  - Access/refresh tokens are no longer handled by frontend JS and stay in HttpOnly cookies.

### Changed
- **Auth Controller Flow (Cookie-first)**:
- **Auth Middleware**:
  - `authenticate` now validates user session using cookie (`ck_access_token`) only.
  - Removed unnecessary bearer-token fallback path from middleware for cookie-session architecture.
- **Config Consolidation**:

---
## Version [1.1.21] - Doc formate Allowed for content upload
**P.R raised by**  : Shubh404-SE on **Date** : 2026-03-02

### Changed
  - Added new content type DOC in Prisma enum: schema.prisma
  - Extended file-type config with ContentType.DOC including:
    - allowed extensions: .doc, .docx and env-based size limit: 10MB
  - updated: file-type.ts for doc config
  - Updated content route Swagger docs
  - file response content types include DOC/DOCX MIME types 
### Tests updated
---
## Version [1.1.20] - Dashboard Inactive Content & Exam Issue Fix
**P.R raised by**  : Shubh404-SE on **Date** : 2026-02-28
### Changed
  - Dashboard queries updated for active content and active exam
  - Added bussines logo to get in response
---

## Version [1.1.19] - Dashboard API
**P.R raised by**  : Shubh404-SE
**Date** : 2026-02-24

### IMPLIMENTED
- **DASHBOARD API**: get dashboard data according to the users role using single route.
  
### Optimizations
- **Admin Stats Querying**:
  - Replaced multiple active-user count queries with grouped aggregation by role.
  - Refactored `dashboard.repo.ts` into reusable query helper functions for repeated patterns.
  - Shared helper queries across Admin, Teacher, and Student dashboard handlers.
- **Role Dashboards**:
  - Continued relation-filter based querying for teacher/student dashboards to avoid large intermediate ID lists.

### Tests
- **Dashboard Route Integration Tests**:
  - Added `tests/integration/routes/dashboard.routes.test.ts`.
  - Covered Admin/Teacher/Student success responses.
  - Covered `401` unauthorized path when authenticated user context is missing.
  - Covered `400`/`404`/`403` mapped error responses from service layer. 

---

## Version [1.1.18] - Content Upload Middleware Error Handling Improvements
**P.R raised by**  : Shubh404-SE
**Date** : 2026-02-20

### Changed
- **Upload Middleware Refactor** 
  - Replaced hardcoded PDF/IMAGE branching with config-driven rule resolution from `FILE_TYPE_CONFIG`.
  - Centralized extension-to-content-type mapping for scalable support of future file types.

### Fixed
- **Multer Error Handling**:
  - Improved normalization of multer errors (`LIMIT_FILE_SIZE`, `LIMIT_UNEXPECTED_FILE`) into consistent `BadRequestError` responses.
- **Connection Reset on Unsupported File Types**:
  - Updated file rejection flow to avoid throwing directly from `fileFilter`.
  - Now stores rejection message on request context and returns controlled `400` JSON from middleware pipeline.
  - Prevents `ERR_CONNECTION_RESET` behavior for unsupported uploads (e.g., `.mp3`, `.mp4`, `.ppt`) and ensures frontend receives backend error message.

---

## Version [1.1.17] - Teacher Profile by User ID API
**P.R raised by**  : Shubh404-SE
**Date** : 2026-02-18

### Added
- **Teacher API**:
  - Added endpoint to fetch teacher profile by user ID:
    - `GET /api/teachers/user/:userId`
  - Integrated controller/service/repository flow and route-level access validation.

### Tests
- **Integration**:
  - Added route tests for `GET /api/teachers/user/:userId` covering:
    - success response when teacher exists
    - `404` when teacher profile is not found for the given user ID

---

## Version [1.1.16] - Return only Active users of a business
**P.R raised by**  : Shubh404-SE
**Date** : 2026-02-19

### Fixed
  -**User Repo**: Now we only return active users.
---

## Version [1.1.15] - Audit Logging & Bug Fixes
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-02-11
### Added
- **API Audit Logging**: 
    - **Schema**: Added `ApiAuditLog` model to `schema.prisma`.
    - **Middleware**: Implemented `apiAuditLogger` to log all request/response details to the database asynchronously.
    - **Verification**: Added `src/scripts/verify-audit.ts` to verify logging functionality.
- **Audit Control**:
    - Implemented `SystemConfig` table to manage system-wide settings.
    - Added CLI script `src/scripts/audit-control.ts` to Enable/Disable/Status checking of auditing.
    - Updated `audit.middleware.ts` to respect the system config (cached).
- **Audit Cleanup**:
    - Integrated `node-cron` to automatically delete audit logs older than 7 days.
- **Jira Ticket** : CK-32

---

## Version [1.1.14] - Active Batches (Role-Aware)
**P.R raised by**  : Shubh404-SE
**Date** : 2026-02-06

### Added
- **Active Batches API**: Added role-aware endpoint to fetch active batches.
  - `GET /api/batches/all`
  - **ADMIN**: all active batches in their business.
  - **TEACHER/STUDENT**: only active batches they belong to.
  - **SUPERADMIN**: all active batches across businesses.

---

## Version [1.1.13] - Exam Name Validation
**P.R raised by**  : shubh404-SE
**Date** : 2026-02-10
### changed Exam DTO
- Added DTO validation to ensure exam name contains at least one alphabet character.
- Applied to both create and update exam flows.

---
## Version [1.1.12] - Business Signup & Slug Support
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-02-02
### Added
- **Business Signup**:
    - **Slug Support**: Added `slug` field to `Business` model to support URL-friendly identification (e.g., `contentkosh.in/vision-ias`).
    - **Create Business**: Enhanced `POST /api/business` to accept `slug`, `logo_url`, `phone`, and `email`.
    - **Get by Slug**: Added `GET /api/business/slug/:slug` endpoint.

### Refactored
- **Architecture**:
    - **Business Service**: Created `BusinessService` to decouple controller from repository.
    - **DTOs**: Implemented strict validation using `CreateBusinessDto` and `UpdateBusinessDto`.
    - **Controller**: Refactored `BusinessController` to use DTOs and Service layer.

## Version [1.1.11] - Re add exam after delete error resolved
**P.R raised by**  : shubh404-SE
**Date** : 2026-02-1
### Changed
- Removed database-level unique constraints for exam name enforcement.
- Implemented application-level validation to ensure only one **ACTIVE** exam with the same name exists per business.
### Fixed
- Prevented creation of multiple ACTIVE exams with the same name under concurrent requests.
- Resolved issues caused by soft-deletes (`status = INACTIVE`) interfering with uniqueness constraints.

## Version [1.1.10] - Content API Admin Access Fix
**P.R raised by**  : shubh404-SE
**Date** : 2026-02-1

### Fixed
- **Admin Access Control (Content API)**: Fixed incorrect authorization logic that was preventing **ADMIN** users from accessing certain Content API operations.  
- Ensured admins now have consistent, unrestricted access to content endpoints in line with role-based access design.

## Version [1.1.9] - Teacher Management API
**P.R raised by**  : Shubh404-SE 
**Date** : 2026-01-30

### Added
- **Teacher Management API**: Introduced full lifecycle management for teacher profiles with strict authorization and validation.
  - **Create Teacher Profile**:
    - `POST /api/teachers/profile`
    - Admin-only creation with business ownership validation.
    - Supports professional and personal details with nested DTO validation.
  - **Get Teacher Profile**:
    - `GET /api/teachers/:teacherId`
    - Accessible to Admins and authorized business users.
  - **Update Teacher Profile**:
    - `PUT /api/teachers/:teacherId`
    - Supports partial updates for professional details, personal details, and status.

- **DTOs**:
  - Added `CreateTeacherDto` and `UpdateTeacherDto` with nested validation using `class-validator` and `class-transformer`.
  - Introduced structured sub-DTOs for `ProfessionalDetails` and `PersonalDetails`.

- **Service Layer**:
  - Implemented `TeacherService` with centralized business rules:
    - Cross-business access control
    - Duplicate teacher prevention
    - Experience validation
    - Ownership-based update permissions

- **Controller Layer**:
  - Added `TeacherController` with consistent response handling using `ApiResponseHandler`.
  - Standardized error mapping for `400`, `403`, and `404` scenarios.

- **Authorization & Validation**:
  - Integrated role-based access control (`ADMIN`, `SUPERADMIN`) and teacher-level authorization.
  - Added strict path param validation and DTO-based request validation.

### Tests
- **Controller Tests**:
  - Added comprehensive unit tests for Teacher controller covering success paths, authorization failures, validation errors, and edge cases.

## Version [1.8.1] - Support for Dynamic UI & Permissions
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-01-24
### Changed
- **Profile API for Dynamic UI**: Enhanced `GET /api/users/profile` to return complete user profile data (including `role`, `name`, and `business` context). This enables the frontend to dynamically render the correct dashboard layout and sidebar items based on the user's identity.

### Fixed
- **Permission Repository**: Fixed `Invalid column` error in `role_permissions` query by removing references to non-existent `isDeleted` column.
- **Architecture Compliance**: Refactored `Auth Controller` to route database requests through `UserService`, ensuring properly layered architecture.

## Version [1.8.0] - Permission API & Role Management
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-01-18
### Added
- **Permission System**:
    - **Models**: Added `Permission` and `RolePermission` tables to `schema.prisma`.
    - **Seeding**: Populated database with standard permissions (`CONTENT_*`, `ANNOUNCEMENT_*`).
    - **Repository**: Created `PermissionRepository` to abstract database operations.
    - **Service**: Implemented `PermissionService` with validation logic (User existence, Permission validity).
    - **Controller**: Implemented `PermissionController` with consistent error handling (`ApiError`).
- **API Endpoints**:
    - `GET /permission`: Fetch permissions for a user (by `user_id` query param).
    - `POST /permission`: Assign new permissions to a user.
    - `PUT /permission`: Replace all permissions for a user.
    - `DELETE /permission`: Remove all or specific permissions for a user.
- **Tests**:
    - **Integration**: Added comprehensive test suite `tests/integration/routes/permission.routes.test.ts` covering all CRUD operations (10 tests).

### Refactored
- **Architecture**: Enforced strict Controller -> Service -> Repository pattern for Permission module.
- **Error Handling**: Standardized usage of `ApiResponseHandler` and typed `ApiError` across the new module.
## Version [1.1.8] - Content Management API
**P.R raised by**  : Shubh404-SE  
**Date** : 2026-01-23

### Added
- **Content Management API**: Implemented full lifecycle management for batch-specific educational content (PDFs and Images).
  - **Create Content (Multipart Upload)**:
    - `POST /api/batches/:batchId/contents`
    - Secure file upload using `multer` with server-side derivation of:
      - `type` (PDF | IMAGE)
      - `filePath`
      - `fileSize`
    - Strict middleware pipeline enforcing authentication, role-based authorization (ADMIN, TEACHER), batch access validation, file validation, and DTO validation.
  - **List Batch Contents**:
    - `GET /api/batches/:batchId/contents`
  - **Get Content Metadata**:
    - `GET /api/contents/:contentId`
  - **Content File Streaming**:
    - `GET /api/contents/:contentId/file`
    - Streams stored files securely without exposing filesystem paths.
  - **Update Content**:
    - `PUT /api/contents/:contentId`
    - Supports metadata updates with proper authorization checks.
  - **Delete Content**:
    - `DELETE /api/contents/:contentId`
    - Cascade deletion handled via Prisma relations.

- **DTOs**:
  - Added `CreateContentDto` and `UpdateContentDto` with strict `class-validator` rules.
  - DTOs validate request body only; path parameters and derived fields are handled outside DTOs.

- **Schema**:
  - Added `Content` model with relations to `Batch` and `User`.
  - Introduced `ContentType` (PDF, IMAGE) and `ContentStatus` (ACTIVE, INACTIVE) enums.
  - Enabled cascade delete behavior.

### Refactored
- **Middleware Pipeline**:
  - Standardized multipart upload flow to ensure predictable preprocessing and validation order.
- **Service Layer**:
  - Enforced explicit service method contracts with no dependency on request or route parameters.
- **Authorization**:
  - Centralized batch-level access validation for all content operations.

### Tests
- **Integration**:
  - Added and verified end-to-end tests covering content creation, retrieval, file streaming, update, and deletion.

## Version [1.7.0] - User & Auth API
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-01-14
### Added
- **Secure Refresh Token Rotation**: Implemented a robust token refresh mechanism to maintain user sessions securely without frequent re-logins.
    - **Endpoint**: `POST /auth/refresh`
    - **Mechanism**: Exchanges a valid (long-lived) refresh token for a new (short-lived) access token.
    - **Security**:
        - Refresh tokens are stored in the database (`RefreshToken` model) with strict expiration times.
        - Support for token revocation (e.g., on logout), limiting the risk of stolen tokens.
        - Prevents "forever" sessions if a user is banned or their access is revoked server-side.
- **Batch User Filtering**: Added ability to filter users within a batch by their role.
    - **Endpoint**: `GET /api/batches/:batchId/users?role=STUDENT`
    - **Use Case**: Allows fetching only Students or Teachers for a specific batch.
- **Swagger Documentation Updates**:
    - Updated `User` schema to include critical fields (`role`, `status`, `mobile`).
    - Standardized API documentation using shared schema references (`$ref`) for consistency.
- **Auth API**: New dedicated authentication routes under `/api/auth`:
    - `POST /auth/signup`: Public user registration (role defaults to USER).
    - `POST /auth/login`: User login with JWT token generation.
    - `POST /auth/logout`: Client-side logout acknowledgement.
    - `GET /auth/me`: Fetch logged-in user profile.
- **User Management API**: Admin-only user CRUD under `/api`:
    - `GET /business/:businessId/users`: List users for a business (with optional role filter).
    - `POST /business/:businessId/users`: Create user for a business.
    - `PUT /users/:userId`: Update user details (name, mobile, role, status).
    - `DELETE /users/:userId`: Soft delete user (sets status to INACTIVE).
- **DTOs**: Added `CreateUserDto`, `UpdateUserDto` with strict `class-validator` rules.
- **Schema**: Updated `User` model:
    - Added `businessId` (FK), `mobile`, `role`, `status`, `emailVerified`, `createdBy`, `updatedBy`.
    - Added `UserStatus` Enum (ACTIVE/INACTIVE).
    - Composite unique constraints on `[businessId, email]` and `[businessId, mobile]`.
- **Removed `BusinessUser` Model**: Simplified user-business relationship to 1:1.

### Refactored
- **Cross-Tenant Authorization**: Enhanced security on user management routes. Now enforces strict checks to ensure admins can only manage users within their own business/tenant.
- **Swagger Schemas**: Refactored `user.routes.ts` to use centralized schema definitions.
- **User Controller**: Refactored to use new schema fields and `UserRepository` methods.
- **Auth Service**: Consolidated `register`, `login`, and token generation logic.
- **Routes**: Separated auth routes from user management routes.
- **Authorization**: Implemented role-based authorization for user management.
- **Middleware**: Added `authMiddleware` to protect routes.

### Tests
- **Integration**: Added more integration tests for user management.

## Version [1.6.0] - Batch API & Test Coverage
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-01-08
### Added
- **Batch API**: Implemented full CRUD operations for Batches linked to Courses.
- **Service Layer**: Introduced `BatchService` for business logic separation.
- **Swagger**: Updated `Exam` schemas to include missing fields (`code`, `startDate`, `endDate`).
- **DTOs**: Added `CreateBatchDto`, `UpdateBatchDto` with strict validation.

### Refactored
- **Standardization**: Unified Controller-Service-Repository architecture across Exam, Course, Subject, and Batch modules.
- **Error Handling**: Consistent use of `ApiResponseHandler` and custom error classes (404, 400).
- **Cleanup**: Removed legacy/redundant code and updated validation middlewares.

### Tests
- **Integration**: Expanded coverage for Filters (`?active=true`) and Error Handling (404/400) across all modules.

## Version [1.5.0] - Course & Subject API Refactoring
**P.R raised by**  : aaditya-singh-21
**Date** : 2026-01-06
### Added
- **Course Status**: Replaced `isActive` boolean with `CourseStatus` Enum (ACTIVE/INACTIVE) in Schema.
- **DTOs**:
    - Added `CreateCourseDto` and `UpdateCourseDto` with strict `class-validator` rules.
    - Added `CreateSubjectDto` and `UpdateSubjectDto` with strict `class-validator` rules.
- **Service Layer**:
    - Implemented `CourseService` to handle business logic and validation, separating it from the controller.
    - Implemented `SubjectService` to handle business logic for Subjects.
- **Mapper**: Added `CourseMapper` and `SubjectMapper` for domain model transformation.
- **Swagger**: Updated `Course`, `Exam`, and `Subject` schemas to reflect `status` Enum.

### Refactored
- **Course Controller**: Refactored to use `CourseService` and updated route handlers to use `validateDto` middleware.
- **Subject Controller**: Refactored to use `SubjectService` and updated route handlers for better error handling and validation.
- **Course Repository**: Updated to use strict typing (`Prisma.CourseUncheckedCreateInput`) and handle `status` enum.
- **Routes**: Removed stale Exam route documentation from `exam.routes.ts` and clarified migration to `business.routes.ts`.

### Tests
- **Integration Tests**: Updated `tests/integration/routes/course.routes.test.ts` to align with new schema (Status Enum) and strict validation rules.

## Version [1.4.0] - Exam API Implementation
**P.R raised by**  : aaditya-singh-21
**Date** : 2025-12-26
### Added
- **Exam Schema**: Updated `Exam` model with `code`, `status` (Enum), `startDate`, `endDate`, and audit fields.
- **Nested Routes**: Added `POST` and `GET` for `/api/business/:businessId/exams`.
- **Exam Status**: Replaced `isActive` boolean with `ExamStatus` Enum (ACTIVE/INACTIVE).

### Refactored
- **Exam Controller**: Implemented strict validation, proper DTO mapping, and business ownership checks.
- **Exam Repository**: Updated all methods to handle new schema fields and soft delete via status Enum.

## Version [1.3.2] - Dynamic API & Optimization
**P.R raised by**  : aaditya-singh-21  
**Date** : 2025-12-22
### Added
- **Dynamic API Support**: Implemented `QueryBuilder` utility to support sparse fieldsets (`?fields=`) and dynamic relation inclusion (`?include=`).
- **Optimization**: Updated `Course` and `Exam` endpoints to allow clients to fetch exactly what they need in a single request, reducing over-fetching and solving the N+1 problem.

### Refactored
- **Code Cleanup**: Removed redundant repository functions `findCourseWithSubjects` and `findExamWithCourses`.
- **Controller Updates**: Refactored `CourseController` and `ExamController` to use generic `findById` methods with explicit options.
- **Removed Deprecated**: Deleted `GET /api/exams/:id/with-courses` and `GET /api/exams/:examId/courses/:courseId/with-subjects` endpoints to clean up codebase.

### Tests
- **Test Updates**: Updated unit and integration tests to cover dynamic query logic and ensure no regressions from the refactor.
- **Enhanced Coverage**: Added specific unit tests for `fields` and `include` query parameters to verify `QueryBuilder` integration.

### Optimizations
- **Database Indexing**: Added foreign key indexes to `schema.prisma` for `Exam`, `Course`, `Subject`, `Batch`, and `Announcement` models to improve query performance.
- **Response Compression**: Enabled `compression` (Gzip/Brotli) middleware in the Express app to reduce API response payload sizes.
- **Advanced Sorting**: Implemented dynamic sorting support in `QueryBuilder` allowing clients to sort results via `?sort=field:asc` or `?sort=field:desc`.

## Version [1.3.1] - Subject & Batch Prisma Conflict Fix
**P.R raised by**  : aaditya-singh-21  
**Date** : 2025-12-20
### Fixed
- **Subject Controller**: Fixed Prisma conflict in `createSubject` where spreading `subjectData` (containing `courseId`) alongside `course: { connect: {...} }` caused a type conflict.
- **Batch Controller**: Fixed same Prisma conflict in `createBatch` where spreading `batchData` (containing `courseId`) alongside `course: { connect: {...} }` caused a type conflict.
- **Course Controller**: Fixed same Prisma conflict in `createCourse` where spreading `courseData` (containing `examId`) alongside `exam: { connect: {...} }` caused a type conflict.
- **Resolution**: Replaced spread operator with explicit property assignment using proper `Prisma.SubjectCreateInput`, `Prisma.BatchCreateInput`, and `Prisma.CourseCreateInput` formats.

### Added
- **Auth**: Admin tokens now have a lifelong expiration.
- **Course API**: `GET` endpoints now include `exam` (name) and `subjects` list.

### Refactored
- **Validation Logic**: Refactored repetitive validation checks in `batch`, `subject`, `course`, and `exam` controllers into a generic `ValidationUtils` class.
- **Utils**: Added `validateNonEmptyString` and `validateDateRange` helper functions to `src/utils/validation.ts`.
- **Standardization**: Unified error messages for required fields and date range validations across all modules.

## Version [1.3.0] - Subject & Batch Module Tests
**P.R raised by**  : aaditya-singh-21  
**Date** : 2025-12-12
### Added
- **Subject Module Tests**:
  - Unit tests: `tests/unit/controllers/subject.controller.test.ts` (12 tests)
  - Integration tests: `tests/integration/routes/subject.routes.test.ts` (13 tests)
- **Batch Module Tests**:
  - Unit tests: `tests/unit/controllers/batch.controller.test.ts` (30 tests)
  - Integration tests: `tests/integration/routes/batch.routes.test.ts` (31 tests)
- **Test Coverage**: All 137 tests passing (8 test suites).

## Version [1.2.0] - Batch-Course Relationship & Course Tests
**P.R raised by**  : aaditya-singh-21  
**Date** : 2025-12-11
### Fixed
- **Schema Update**: Fixed `Batch` model to link to `Course` instead of `Business`, aligning with the business model hierarchy: `Business → Exam → Course → Batch`.
- **Repository Update**: Updated `batch.repo.ts` to use `courseId` instead of `businessId`.
- **Controller Update**: Updated `batch.controller.ts` to validate against `Course` instead of `Business`.
- **Routes Update**: Changed batch endpoint from `/api/batches/business/:businessId` to `/api/batches/course/:courseId`.
- **Seed Data**: Updated `seed.ts` to create batches linked to courses.

### Added
- **Course Module Tests**:
  - Unit tests: `tests/unit/controllers/course.controller.test.ts` (13 tests)
  - Integration tests: `tests/integration/routes/course.routes.test.ts` (14 tests)
- **Test Coverage**: All 51 tests passing (22 exam + 29 course tests).

## Version [1.1.0] - Exam Management Module
**P.R raised by**  : aaditya-singh-21  
**Date** : 2025-12-08
### Added
- **Exam CRUD Endpoints**:
  - `POST /api/exams`: Create new exams (Admin only).
  - `GET /api/exams`: List exams by business ID.
  - `GET /api/exams/:id`: Get exam details.
  - `PUT /api/exams/:id`: Update exam details.
  - `DELETE /api/exams/:id`: Soft delete exams.
- **Validation**: Added 50-character limit for exam names.
- **Repository**: Updated `exam.repo.ts` with soft delete support.
- **Tests**: Added unit tests for exam controller.

## Version [1.0.1] - login crash fix
**P.R raised by**  : aaditya-singh-21  
**Date** : 2025-12-04
### Fixed
- Fix login crash due to mismatched `id` naming between AuthService and user repository.
