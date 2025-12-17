# 🔌 Backend Integration Guide

This document explains how to integrate the Woodzon frontend with your backend API.

---

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Environment Configuration](#environment-configuration)
3. [API Endpoints](#api-endpoints)
4. [Testing the Integration](#testing-the-integration)
5. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### Step 1: Copy Environment File

```bash
cp .env.example .env
```

### Step 2: Update API Base URL

Edit `.env` file:

```env
# For Local Backend
VITE_API_BASE_URL=http://localhost:8080/api/v1

# For Production Backend
# VITE_API_BASE_URL=https://api.woodzon.com/api/v1
```

### Step 3: Disable Mock Data (when backend is ready)

```env
VITE_USE_MOCK_DATA=false
```

### Step 4: Restart Development Server

```bash
npm run dev
```

---

## ⚙️ Environment Configuration

### Available Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8080/api/v1` | ✅ Yes |
| `VITE_RAZORPAY_KEY_ID` | Razorpay payment key | - | ✅ Yes |
| `VITE_USE_MOCK_DATA` | Use mock data for testing | `true` | ❌ No |
| `VITE_ENABLE_LOCALSTORAGE_FALLBACK` | Enable localStorage fallback | `true` | ❌ No |

### Example Configurations

#### Development (Backend Running Locally)
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_USE_MOCK_DATA=false
VITE_ENABLE_LOCALSTORAGE_FALLBACK=true
VITE_RAZORPAY_KEY_ID=rzp_test_your_key_here
```

#### Production
```env
VITE_API_BASE_URL=https://api.woodzon.com/api/v1
VITE_USE_MOCK_DATA=false
VITE_ENABLE_LOCALSTORAGE_FALLBACK=false
VITE_RAZORPAY_KEY_ID=rzp_live_your_key_here
```

---

## 📡 API Endpoints

The frontend expects the following API endpoints to be available:

### 🔵 Reviews API

#### 1. Get Pending Reviews
```
GET /api/v1/reviews/my-pending
Authorization: Bearer {token}

Response:
{
  "data": [
    {
      "order_id": "ord_123",
      "ordered_at": "2025-12-15T10:00:00Z",
      "delivered_at": "2025-12-17T14:30:00Z",
      "items": [
        {
          "item_id": "item_456",
          "product_id": "prod_789",
          "title": "Product Name",
          "image": "https://...",
          "seller_name": "Seller Name",
          "seller_id": "seller_123"
        }
      ]
    }
  ]
}
```

#### 2. Get Submitted Reviews
```
GET /api/v1/reviews/my-submitted
Authorization: Bearer {token}

Response:
{
  "data": [
    {
      "review_id": "rev_123",
      "product_id": "prod_789",
      "product_title": "Product Name",
      "rating": 5,
      "title": "Great product!",
      "review": "Very satisfied with this purchase...",
      "images": ["https://..."],
      "reviewed_at": "2025-12-15T10:00:00Z",
      "status": "published"
    }
  ]
}
```

#### 3. Submit Product Review
```
POST /api/v1/reviews/product
Authorization: Bearer {token}
Content-Type: multipart/form-data

Body (FormData):
- product_id: string
- order_id: string
- item_id: string
- rating: number (1-5)
- title: string
- review: string
- images[]: file[] (optional)
- tags[]: string[] (optional)

Response:
{
  "message": "Review submitted successfully",
  "data": {
    "review_id": "rev_123",
    ...
  }
}
```

#### 4. Submit Seller Review
```
POST /api/v1/reviews/seller
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
  "order_id": "ord_123",
  "seller_id": "seller_456",
  "rating": 5,
  "title": "Excellent seller!",
  "review": "Fast shipping and great communication...",
  "communication_rating": 5,
  "packaging_rating": 5,
  "delivery_speed_rating": 5
}

Response:
{
  "message": "Seller review submitted successfully",
  "data": {
    "review_id": "rev_789",
    ...
  }
}
```

#### 5. Edit Product Review
```
PUT /api/v1/reviews/product/{review_id}
Authorization: Bearer {token}
Content-Type: multipart/form-data

Body (FormData):
- rating: number (1-5)
- title: string
- review: string
- images[]: file[] (optional)

Response:
{
  "message": "Review updated successfully"
}
```

#### 6. Delete Review
```
DELETE /api/v1/reviews/product/{review_id}
Authorization: Bearer {token}

Response:
{
  "message": "Review deleted successfully"
}
```

---

## 🧪 Testing the Integration

### 1. Check API Health

The frontend will automatically check if the backend is available. You can manually test:

```bash
curl http://localhost:8080/api/v1/health
```

### 2. Test Review Submission

1. **Navigate to Reviews Page**: `http://localhost:3003/reviews`
2. **Click "Rate Product"** on any pending review
3. **Fill out the review form**
4. **Submit the review**
5. **Check browser console** for API calls
6. **Verify in "Submitted Reviews" tab**

### 3. Test Review Editing

1. **Go to "Submitted Reviews" tab**
2. **Click "Edit" button** on any review
3. **Modify the review**
4. **Submit changes**
5. **Verify updates appear**

### 4. Test Review Deletion

1. **Go to "Submitted Reviews" tab**
2. **Click "Delete" button** on any review
3. **Confirm deletion**
4. **Verify review is removed**

---

## 🔍 How It Works

### Current Behavior (Without Backend)

```javascript
// Frontend tries API call
try {
  const response = await reviewsAPI.submitProductReview(formData);
  // Success! Use API response
} catch (error) {
  // API failed, use localStorage fallback
  console.log('⚠️ API not available, using localStorage');

  // Save to localStorage
  const review = { review_id: 'rev_123', ... };
  localStorage.setItem('userReviews', JSON.stringify([review]));

  // Show success message
  alert('✅ Review submitted successfully!');
}
```

### Behavior When Backend is Live

```javascript
// Frontend tries API call
try {
  const response = await reviewsAPI.submitProductReview(formData);
  // Success! Use API response ✅
  alert(response.data.message);

  // No localStorage fallback needed
} catch (error) {
  // Show actual API error
  alert('Failed to submit review. Please try again.');
}
```

---

## 🛠️ Troubleshooting

### Issue: Reviews not showing after submission

**Solution:**
1. Check browser console for errors
2. Verify API endpoint is correct
3. Check if backend is running
4. Verify authentication token is valid

### Issue: CORS errors

**Solution:**
Add CORS headers in your backend:

```javascript
// Express.js example
app.use(cors({
  origin: 'http://localhost:3003',
  credentials: true
}));
```

### Issue: 401 Unauthorized errors

**Solution:**
1. Check if user is logged in
2. Verify JWT token is valid
3. Check token expiration
4. Ensure Authorization header is sent

### Issue: Images not uploading

**Solution:**
1. Verify backend accepts `multipart/form-data`
2. Check file size limits (frontend: 5MB per image)
3. Verify image upload endpoint is working

---

## 📝 Backend Requirements

### Authentication

- Frontend sends JWT token in `Authorization: Bearer {token}` header
- Token is stored in `localStorage.getItem('token')`
- 401 responses automatically redirect to login page

### Response Format

All API responses should follow this format:

```json
{
  "message": "Success message",
  "data": { ... }
}
```

Or for errors:

```json
{
  "message": "Error message",
  "error": "ERROR_CODE"
}
```

### File Upload

- Accept `multipart/form-data` for product reviews with images
- Maximum 5 images per review
- Maximum 5MB per image
- Supported formats: JPG, PNG, WebP

---

## ✅ Checklist for Going Live

- [ ] Backend API is deployed and accessible
- [ ] Update `VITE_API_BASE_URL` in `.env`
- [ ] Set `VITE_USE_MOCK_DATA=false`
- [ ] Update Razorpay key to production key
- [ ] Test all review functionality
- [ ] Verify CORS is configured correctly
- [ ] Test authentication flow
- [ ] Test image uploads
- [ ] Monitor error logs
- [ ] Set up error tracking (Sentry, etc.)

---

## 🆘 Support

If you encounter any issues during integration:

1. Check browser console for errors
2. Check network tab for failed requests
3. Verify environment variables are set correctly
4. Ensure backend is running and accessible
5. Check API response format matches expected format

---

**Last Updated:** December 15, 2025
**Frontend Version:** 1.0.0
**Compatible Backend API Version:** v1

