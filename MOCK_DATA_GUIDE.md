# 🧪 Mock Data Testing Guide

## ✅ **ISSUE FIXED - Now Using Mock Data**

The address functionality now works **without requiring a backend** by using localStorage for testing!

---

## 🎯 **What Changed**

### **Before:**
- ❌ Required backend API to be running
- ❌ Failed with "Failed to add address" error
- ❌ Couldn't test without authentication

### **After:**
- ✅ Works completely offline with mock data
- ✅ Saves addresses to browser localStorage
- ✅ No backend or authentication required
- ✅ Perfect for testing and development

---

## 🚀 **How to Use**

### **1. Automatic Initialization**
When you load the app, it automatically creates 2 sample addresses:
- **Home Address** (Default) - KPHB Colony, Hyderabad
- **Work Address** - Madhapur, Hyderabad

### **2. Add New Address**
1. Navigate to `/addresses/new` or click "Add a New Address"
2. Fill in the form:
   - Name: Your name
   - Phone: 10-digit number
   - PIN Code: 5-6 digits
   - Address, City, State
   - Optional: Alternate phone, Landmark
3. Select address type (Home/Work/Other)
4. Check "Make this my default address" if needed
5. Click "Save Address"
6. ✅ Success! Address saved to localStorage

### **3. View All Addresses**
- Navigate to `/my-addresses`
- See all saved addresses
- Click "Edit" to modify
- Click "Set as Default" to change default address

### **4. Use in Checkout**
- Navigate to `/checkout/address`
- Select from saved addresses
- Choose delivery method
- Continue to payment

---

## 🔧 **Developer Tools**

### **Browser Console Commands**

Open browser console (F12) and use these commands:

```javascript
// View all saved addresses
mockData.get()

// Initialize sample addresses (resets to 2 default addresses)
mockData.init()

// Clear all addresses
mockData.clear()

// Add a custom address
mockData.add({
  name: 'Jane Smith',
  phone: '5551234567',
  address_line1: '789 Oak Avenue',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001',
  address_type: 'home',
  is_default: false
})

// Set address as default (use address_id from mockData.get())
mockData.setDefault(1234567890)

// Delete an address (use address_id from mockData.get())
mockData.delete(1234567890)
```

---

## 📊 **Data Structure**

Addresses are stored in localStorage as JSON:

```json
{
  "address_id": 1234567890,
  "name": "John Doe",
  "phone": "1234567890",
  "alternate_phone": "9876543210",
  "address_line1": "123 Main Street",
  "address_line2": "KPHB Colony",
  "landmark": "Near Apollo Hospital",
  "city": "Hyderabad",
  "state": "Telangana",
  "pincode": "500032",
  "country": "USA",
  "address_type": "home",
  "is_default": true,
  "created_at": "2024-01-15T10:30:00Z"
}
```

---

## 🔄 **Switching Between Mock and Real API**

To switch from mock data to real API:

1. Open these files:
   - `src/pages/AddAddress.jsx`
   - `src/pages/DeliveryAddress.jsx`
   - `src/pages/MyAddresses.jsx`

2. Find this line in each file:
   ```javascript
   const USE_MOCK_DATA = true;
   ```

3. Change to:
   ```javascript
   const USE_MOCK_DATA = false;
   ```

4. Save and refresh the app

---

## 🧪 **Testing Scenarios**

### **Test 1: Add New Address**
1. Go to `/addresses/new`
2. Click "Use My Current Location" (if browser supports)
3. Or fill form manually
4. Save address
5. ✅ Check: Address appears in `/my-addresses`

### **Test 2: Edit Address**
1. Go to `/my-addresses`
2. Click "Edit" on any address
3. Modify fields
4. Save
5. ✅ Check: Changes are reflected

### **Test 3: Set Default Address**
1. Go to `/my-addresses`
2. Click "Set as Default" on non-default address
3. ✅ Check: Default badge moves to selected address

### **Test 4: Use in Checkout**
1. Add items to cart
2. Go to `/checkout/address`
3. Select an address
4. Choose delivery method
5. Continue to payment
6. ✅ Check: Selected address is used

---

## 📱 **Browser Storage**

### **View Stored Data**
1. Open DevTools (F12)
2. Go to "Application" tab
3. Expand "Local Storage"
4. Click on your domain
5. Find key: `mockAddresses`
6. See JSON data

### **Clear Data**
```javascript
localStorage.removeItem('mockAddresses')
// or
mockData.clear()
```

---

## ✅ **Features Working with Mock Data**

- ✅ Add new address
- ✅ Edit existing address
- ✅ Delete address (via mockData.delete())
- ✅ Set default address
- ✅ View all addresses
- ✅ Use address in checkout
- ✅ Location detection (auto-fill form)
- ✅ Form validation
- ✅ Address type selection (Home/Work/Other)

---

## 🎉 **Success!**

Your address management system is now fully functional with mock data! You can:
- Test all features without a backend
- Develop and debug easily
- Switch to real API when ready

**Happy Testing!** 🚀

