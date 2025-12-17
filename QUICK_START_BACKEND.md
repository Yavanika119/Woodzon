# 🚀 Quick Start: Backend Integration

## ⚡ 3-Step Integration

### Step 1: Update Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and update:
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_USE_MOCK_DATA=false
```

### Step 2: Restart Development Server

```bash
npm run dev
```

### Step 3: Test!

Open browser console and submit a review. You'll see:

```
📤 [API CALL] Submitting product review via backend...
✅ [API SUCCESS] Product review submitted: {...}
```

---

## 🔍 How to Know It's Working

### ✅ Backend is Connected

Browser console shows:
```
✅ [API SUCCESS] Pending reviews loaded from backend: [...]
✅ [API SUCCESS] Submitted reviews loaded from backend: [...]
```

### ⚠️ Backend is NOT Connected (Fallback Mode)

Browser console shows:
```
⚠️ [API FALLBACK] Backend not available, using localStorage
✅ [LOCALSTORAGE] Review saved to localStorage: {...}
```

---

## 📋 Required Backend Endpoints

Your backend must implement these endpoints:

### Reviews API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/reviews/my-pending` | Get pending reviews |
| `GET` | `/api/v1/reviews/my-submitted` | Get submitted reviews |
| `POST` | `/api/v1/reviews/product` | Submit product review |
| `POST` | `/api/v1/reviews/seller` | Submit seller review |
| `PUT` | `/api/v1/reviews/product/{id}` | Edit product review |
| `DELETE` | `/api/v1/reviews/product/{id}` | Delete review |

---

## 🧪 Testing Without Backend

The app works perfectly without backend using localStorage:

1. ✅ Submit reviews → Saved to localStorage
2. ✅ View reviews → Loaded from localStorage
3. ✅ Edit reviews → Updated in localStorage
4. ✅ Delete reviews → Removed from localStorage

---

## 🔄 Switching from Mock to Real API

### Current (Mock Mode)
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_USE_MOCK_DATA=true  # ← Using mock data
```

### Production (Real API)
```env
VITE_API_BASE_URL=https://api.woodzon.com/api/v1
VITE_USE_MOCK_DATA=false  # ← Using real backend
```

**That's it!** No code changes needed. Just update `.env` and restart.

---

## 🐛 Troubleshooting

### Issue: Reviews not saving to backend

**Check:**
1. Is backend running? `curl http://localhost:8080/api/v1/health`
2. Is CORS enabled? Check browser console for CORS errors
3. Is authentication working? Check if token is in localStorage

**Solution:**
```javascript
// Check in browser console:
localStorage.getItem('token')  // Should return JWT token
```

### Issue: Getting 401 Unauthorized

**Solution:**
1. Make sure user is logged in
2. Check if token is expired
3. Verify backend accepts `Authorization: Bearer {token}` header

### Issue: Images not uploading

**Solution:**
1. Backend must accept `multipart/form-data`
2. Check file size limits (frontend: 5MB per image)
3. Verify Content-Type header is set correctly

---

## 📝 Example Backend Response Format

### Success Response
```json
{
  "message": "Review submitted successfully",
  "data": {
    "review_id": "rev_123456",
    "product_id": "prod_789",
    "rating": 5,
    "title": "Great product!",
    "review": "Very satisfied...",
    "status": "published",
    "created_at": "2025-12-15T10:30:00Z"
  }
}
```

### Error Response
```json
{
  "message": "Failed to submit review",
  "error": "VALIDATION_ERROR"
}
```

---

## ✅ Pre-Launch Checklist

- [ ] Backend API is deployed
- [ ] Updated `VITE_API_BASE_URL` in `.env`
- [ ] Set `VITE_USE_MOCK_DATA=false`
- [ ] Updated Razorpay key to production
- [ ] Tested review submission
- [ ] Tested review editing
- [ ] Tested review deletion
- [ ] Verified CORS is configured
- [ ] Tested authentication flow
- [ ] Tested image uploads

---

## 🆘 Need Help?

1. **Check browser console** for detailed logs
2. **Check network tab** for API requests/responses
3. **Verify `.env` file** is configured correctly
4. **Test backend directly** using curl or Postman

---

**Ready to go live?** See [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md) for complete documentation.

