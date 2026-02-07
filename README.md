# Social Media Campaign Tracker - Frontend

A modern web application for tracking and managing social media marketing campaigns. Built with Next.js and React.

## Live Deployment

- **Frontend**: https://socialbooster-frontend-756805614758.asia-south1.run.app
- **Dashboard**: https://socialbooster-frontend-756805614758.asia-south1.run.app/
- **Campaigns**: https://socialbooster-frontend-756805614758.asia-south1.run.app/campaigns
- **Content Ideas**: https://socialbooster-frontend-756805614758.asia-south1.run.app/content-ideas

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 15 (React 19) |
| Styling | CSS |
| Charts | Recharts |
| HTTP Client | Fetch API |
| Deployment | Google Cloud Run |

## Features

### 1. Full CRUD Operations (UI)
- Create new marketing campaigns with form validation
- View campaigns in grid layout with search and filtering
- Edit campaign details inline
- Delete campaigns with confirmation

### 2. Data Visualization Dashboard
- Summary statistics cards (total campaigns, active, budget, impressions, clicks)
- Campaign status breakdown (pie chart)
- Campaign platform breakdown (bar chart)
- Recent campaigns table

### 3. Third-Party API Integration
- Content Ideas page powered by News API
- Search trending topics for campaign inspiration
- Real-time article suggestions with images

---

## Local Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Backend API running (see backend repository)

### 1. Clone the Repository

```bash
git clone https://github.com/aryanjain123/socialbooster-frontend.git
cd socialbooster-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

For production, set this to your deployed backend URL.

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at http://localhost:3000

---

## How to Test

### UI Flow to Test CRUD

1. **Create Campaign**
   - Navigate to `/campaigns/new` or click "Create Campaign" button
   - Fill in the form: name, description, platform, status, budget, dates
   - Click "Save Campaign"
   - Verify campaign appears in the campaigns list

2. **Read/View Campaigns**
   - Navigate to `/campaigns`
   - View all campaigns in grid layout
   - Use search to filter campaigns
   - Click on a campaign to see details

3. **Update Campaign**
   - On campaigns page, click "Edit" on any campaign card
   - Modify any fields
   - Click "Save" to update
   - Verify changes are reflected

4. **Delete Campaign**
   - On campaigns page, click "Delete" on any campaign card
   - Confirm deletion in the dialog
   - Verify campaign is removed from list

### Report/Visualization

Navigate to `/` (Dashboard) to view:
- Summary statistics at the top
- Status breakdown pie chart
- Platform breakdown bar chart
- Recent campaigns table

Create, update, or delete campaigns and observe the dashboard update in real-time.

### Third-Party API Feature

Navigate to `/content-ideas` to test News API integration:
- Enter a topic in the search box (e.g., "Instagram marketing")
- Click Search or press Enter
- View trending news articles from real sources
- Click on trending topic buttons for quick searches

---

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Dashboard
│   │   ├── campaigns/         # Campaigns pages
│   │   │   ├── page.tsx       # Campaigns list
│   │   │   ├── new/page.tsx   # Create campaign
│   │   │   └── [id]/          # Campaign details/edit
│   │   └── content-ideas/     # News API page
│   │       └── page.tsx
│   ├── components/            # React components
│   │   ├── charts/            # Recharts components
│   │   ├── CampaignCard.tsx
│   │   ├── CampaignForm.tsx
│   │   ├── NewsCard.tsx
│   │   └── ...
│   └── lib/
│       └── api.ts             # API client
├── public/                    # Static assets
├── package.json
├── Dockerfile
├── .env.example
└── README.md
```

---

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

---

## Docker

### Build and Run

```bash
docker build -t socialbooster-frontend .
docker run -p 3000:3000 socialbooster-frontend
```

### Using Docker Compose (from parent directory)

```bash
docker-compose up frontend
```

---

## Deployment (GCP Cloud Run)

The frontend is deployed on Google Cloud Run.

### Build and Deploy

```bash
# Build production image
docker build --target production \
  --build-arg NEXT_PUBLIC_API_URL=https://socialbooster-backend-756805614758.asia-south1.run.app \
  -t asia-south1-docker.pkg.dev/socialboostermedia/socialbooster-repo/frontend:latest .

# Push to Artifact Registry
docker push asia-south1-docker.pkg.dev/socialboostermedia/socialbooster-repo/frontend:latest

# Deploy to Cloud Run
gcloud run deploy socialbooster-frontend \
  --image asia-south1-docker.pkg.dev/socialboostermedia/socialbooster-repo/frontend:latest \
  --platform managed --region asia-south1 --allow-unauthenticated
```

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| NEXT_PUBLIC_API_URL | Backend API URL | Yes |

---

## Related Repository

- **Backend**: https://github.com/YOUR_USERNAME/socialbooster-backend

---

## License

MIT License
