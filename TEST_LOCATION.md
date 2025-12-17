# Location Detection Testing Guide

## How to Test Location Detection

### 1. **Browser Permissions**
- When you click "Use My Current Location", your browser will ask for permission
- Click "Allow" when prompted
- If you previously blocked location access, you need to reset it:
  - **Chrome**: Click the lock icon in address bar → Site settings → Location → Allow
  - **Firefox**: Click the lock icon → Permissions → Location → Allow
  - **Edge**: Click the lock icon → Permissions for this site → Location → Allow

### 2. **Check Browser Console**
Open Developer Tools (F12) and check the Console tab for:
- `📍 Location detected: [latitude] [longitude]` - GPS coordinates received
- `🗺️ Geocoding response: {...}` - Address data from API
- Any error messages

### 3. **Common Issues & Solutions**

#### Issue: "Detecting Location..." never completes
**Causes:**
- Location permission denied
- GPS/location services disabled on device
- Browser doesn't support geolocation
- Network timeout

**Solutions:**
1. Check browser permissions (see step 1)
2. Enable location services on your device:
   - **Windows**: Settings → Privacy → Location → On
   - **Mac**: System Preferences → Security & Privacy → Privacy → Location Services
3. Try a different browser
4. Check your internet connection

#### Issue: Location detected but address not filled
**Causes:**
- Reverse geocoding API failed
- CORS policy blocking the request
- API rate limiting

**Solutions:**
1. Check console for API errors
2. Wait a few seconds and try again
3. Use manual entry instead

### 4. **Expected Behavior**
1. Click "Use My Current Location" button
2. Button shows "Detecting Location..." with spinning icon
3. Browser asks for location permission (first time only)
4. After 2-5 seconds, you should see:
   - Success alert: "✅ Location detected successfully!"
   - Form fields auto-filled with your address
5. Review and edit the detected address if needed

### 5. **Manual Testing Steps**
1. Navigate to `/addresses/new`
2. Click "Use My Current Location"
3. Allow location access when prompted
4. Wait for detection to complete
5. Verify form fields are populated
6. Make any necessary corrections
7. Click "Save Address"

### 6. **Debugging Console Commands**
Open browser console and run:
```javascript
// Test if geolocation is supported
console.log('Geolocation supported:', 'geolocation' in navigator);

// Test location detection
navigator.geolocation.getCurrentPosition(
  (pos) => console.log('✅ Location:', pos.coords),
  (err) => console.error('❌ Error:', err),
  { enableHighAccuracy: true, timeout: 10000 }
);
```

### 7. **Alternative: Use Mock Location**
If location detection doesn't work, you can manually enter:
- PIN Code: Your postal code
- Address: Your street address
- City: Your city
- State: Your state

