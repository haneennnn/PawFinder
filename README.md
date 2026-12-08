# PawFinder

PawFinder is a full-stack web application for reporting lost and found pets, claiming pets, and coordinating animal rescue cases.

## Live Deployment

| Service | URL |
|---|---|
| Frontend (Angular) | https://paw-finder-ucpp.vercel.app |
| Backend API (Express) | https://paw-finder-mauve.vercel.app |
| API base URL | https://paw-finder-mauve.vercel.app/api/v1 |
| Database | MongoDB Atlas (managed cloud database) |
| Image storage | Cloudinary |

All services are served over HTTPS.

## Test Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `<noha23@gmail.com>` | `<noha5678>` |
| rescueorganization| `<sama23@gmail.com>` | `<sama1234>` |



## Technology Stack

- **Frontend:** Angular, TypeScript, Angular Router with route guards, HTTP interceptor for the JWT
- **Backend:** Node.js, Express 5
- **Database:** MongoDB Atlas with Mongoose
- **Authentication:** JWT (7-day expiry), bcrypt password hashing
- **Image uploads:** Multer + `multer-storage-cloudinary` + Cloudinary
- **Hosting:** Vercel (frontend and backend as separate projects)

## Architecture

```mermaid
flowchart LR
    U[User browser] -->|HTTPS| FE[Angular frontend<br/>Vercel]
    FE -->|REST /api/v1 + JWT| BE[Express API<br/>Vercel serverless]
    BE -->|Mongoose| DB[(MongoDB Atlas)]
    BE -->|image upload| CL[Cloudinary]
    CL -->|image URL stored in DB| BE
    U -->|loads images by URL| CL
```

### Collections

`User`, `PetReport` (lost pets), `FoundPetReport`, `Claim`, `RescueCase`.
Reports, claims and rescue cases reference the `User` who created them (`createdBy`), and a `Claim` references the `PetReport` it concerns.

### Roles

`admin`, `moderator`, `petOwner` (default), `finder`, `rescueOrganization`.

- `admin`: view and manage users and roles, view dashboard statistics, delete any report.
- `rescueOrganization`: create rescue cases.
- Authenticated users: create reports and claims, and edit or delete their own.
- Anyone: read reports, claims and rescue cases.

## API Overview

Base path: `/api/v1`. Routes marked 🔒 require `Authorization: Bearer <token>`.

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/signup`, `POST /auth/login` |
| Users | 🔒 `GET /users/profile`, 🔒 admin `GET /users`, 🔒 admin `PATCH /users/:id/role` |
| Pet reports | `GET /petReports`, `GET /petReports/:id`, 🔒 `POST /petReports`, 🔒 `PATCH /petReports/:id`, 🔒 `DELETE /petReports/:id` |
| Found pet reports | `GET /foundPetReports`, `GET /foundPetReports/:id`, 🔒 `POST /foundPetReports`, 🔒 `PATCH /foundPetReports/:id`, 🔒 `DELETE /foundPetReports/:id` |
| Claims | `GET /claims`, `GET /claims/:id`, 🔒 `GET /claims/my-claims`, 🔒 `POST /claims`, 🔒 `PATCH /claims/:id`, 🔒 `DELETE /claims/:id` |
| Rescue cases | `GET /rescueCases`, `GET /rescueCases/:id`, 🔒 rescue org `POST /rescueCases`, 🔒 `PATCH /rescueCases/:id`, 🔒 `DELETE /rescueCases/:id` |
| Dashboard | 🔒 admin `GET /dashboard/stats` |

Creating or updating a pet report or found pet report is sent as `multipart/form-data`. The image goes in a file field named **`image`** (JPG, JPEG, PNG or WebP).

A Postman collection is available in `backend/postman`.

## Image Uploads with Cloudinary

Vercel serverless functions have a read-only, non-persistent filesystem, so images cannot be saved to a local `uploads/` folder. Uploads go to Cloudinary instead.

How it works:

1. The route runs `upload.single("image")` (`middleware/upload.js`), which uses `CloudinaryStorage`.
2. The file is streamed directly to Cloudinary. Nothing is written to disk.
3. Images are stored in `pawfinder/petReports` or `pawfinder/foundPetReports` depending on the route.
4. The controller saves the **full Cloudinary HTTPS URL** (`req.file.path`) in the report's `image` field.
5. The frontend uses that URL directly as the image `src`.
6. When a report or its image is deleted or replaced, `utils/deleteUploadedFile.js` extracts the public ID from the stored URL and deletes the image from Cloudinary.

## Environment Variables

### Backend (`backend/.env` locally, Vercel → Settings → Environment Variables in production)

| Name | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `PORT` | Local port (default `3000`) |

`.env` is listed in `.gitignore` and must never be committed. Do not store credentials in any other file in the repository.

## Running Locally

### Backend

```bash
cd backend
npm install
# create backend/.env with the variables above
npm run dev        # nodemon server.js, http://localhost:3000
```

### Frontend

```bash
cd frontend
npm install
npm start          # ng serve, http://localhost:4200
```

The frontend API address is set in `frontend/src/app/core/constants/api.constants.ts`. Point it at `http://localhost:3000/api/v1` for local development.

CORS on the backend allows `http://localhost:4200` and the production frontend URL.

## Deployment (Vercel)

Two separate Vercel projects are connected to the same GitHub repository.

**Backend project**
1. Import the repository and set **Root Directory** to `backend`.
2. Add all backend environment variables for the **Production** environment.
3. Deploy. Every push to `main` triggers a new deployment.
4. After changing any environment variable, **redeploy**. Variables only apply to new deployments.

**Frontend project**
1. Import the same repository and set **Root Directory** to `frontend` (Angular preset).
2. Deploy. Every push to `main` triggers a new deployment.

**MongoDB Atlas:** under Network Access, allow connections from Vercel (Atlas requires an IP allow-list entry; `0.0.0.0/0` is the usual choice for serverless hosts, combined with a strong database password).

**Cloudinary:** create an account, then copy the cloud name, API key and API secret from the dashboard into the Vercel backend variables.

### Troubleshooting notes from deployment

| Symptom | Cause | Fix |
|---|---|---|
| `POST /foundPetReports` returns 500 `Internal server error` only when an image is attached | Cloudinary credentials not visible to the deployed function (`Must supply api_key`) | Set the three `CLOUDINARY_*` variables on the backend project for Production, then redeploy |
| Image uploads succeed but images do not display | Frontend prepended the backend address to the stored URL | Use the stored Cloudinary URL directly as the image `src` |
| Error handler hides the real cause | Generic 500 message | Log the full error in the server and check Vercel → Logs |

## Known Limitations

- Lists are not yet paginated on the server.
- Access tokens last 7 days; refresh-token rotation is not implemented.


