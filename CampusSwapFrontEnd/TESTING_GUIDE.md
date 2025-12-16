# InvenFlow Testing & Quality Assurance Guide

## Overview
This guide covers testing strategies, error handling, and quality assurance for the InvenFlow e-commerce platform.

---

## Unit Testing Setup

### Testing Stack
- **Framework**: Jest
- **React Testing**: React Testing Library
- **API Mocking**: MSW (Mock Service Worker)

### Installation (When Ready)
```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom msw
```

### Test File Structure
```
src/
  __tests__/
    components/
      Header.test.jsx
      ReviewForm.test.jsx
    pages/
      Login.test.jsx
      BrowsePage.test.jsx
    api/
      productApi.test.js
    utils/
      validation.test.js
      errorHandler.test.js
```

---

## Input Validation

### Implemented Validation Utilities
Located in `src/utils/validation.js`

#### Email Validation
```javascript
import { validateEmail } from "../utils/validation";
validateEmail("user@example.com"); // true
validateEmail("invalid-email");     // false
```

#### Password Validation
- Minimum 6 characters
- Must contain at least 1 letter
- Must contain at least 1 number

```javascript
import { validatePassword } from "../utils/validation";
validatePassword("pass123"); // true
validatePassword("pass");    // false
```

#### Card Number Validation (Luhn Algorithm)
```javascript
import { validateCardNumber } from "../utils/validation";
validateCardNumber("4532123456789012"); // true
validateCardNumber("1234567890123456"); // false
```

#### Other Validators
- `validateExpiryDate(expiryDate)` - MM/YY format
- `validateCVV(cvv)` - 3-4 digits
- `validateName(name)` - 2-50 chars
- `validateProductName(name)` - 2-200 chars
- `validateProductDescription(desc)` - 10-2000 chars
- `validatePrice(price)` - Positive number
- `validatePostalCode(code)` - 4 digits (SA format)
- `validateAddressLine(address)` - 5-255 chars
- `validateCity(city)` - 2-50 chars

#### Text Sanitization
```javascript
import { sanitizeText } from "../utils/validation";
sanitizeText("<script>alert('xss')</script>"); // ""
sanitizeText("  clean text  ");                 // "clean text"
```

---

## Error Handling

### Implemented Error Utilities
Located in `src/utils/errorHandler.js`

#### User-Friendly Error Messages
Automatically maps technical errors to user-friendly messages:
- "Invalid credentials" → "Email or password is incorrect"
- "401" → "Unauthorized. Please log in again"
- "Card expired" → "Your card has expired. Please use a different card"

```javascript
import { getErrorMessage } from "../utils/errorHandler";
try {
  // some operation
} catch (err) {
  const friendlyMessage = getErrorMessage(err);
  setError(friendlyMessage); // Display to user
}
```

#### Error Type Detection
```javascript
import { 
  isNetworkError, 
  isValidationError, 
  isAuthError, 
  isPermissionError 
} from "../utils/errorHandler";

try {
  // some operation
} catch (err) {
  if (isNetworkError(err)) {
    // Show retry button
  } else if (isAuthError(err)) {
    // Redirect to login
  } else if (isPermissionError(err)) {
    // Show "Access Denied" message
  }
}
```

#### Error Logging
```javascript
import { logError } from "../utils/errorHandler";

try {
  // some operation
} catch (err) {
  logError(err, "ProductUpload"); // Logs with context in dev mode
  throw err;
}
```

---

## Integration Testing Scenarios

### Authentication Flow
- [ ] User signup with valid data
- [ ] User signup with duplicate email
- [ ] User signup with invalid password
- [ ] User login with correct credentials
- [ ] User login with incorrect password
- [ ] Admin login redirects to `/admin`
- [ ] Regular user login redirects to `/profile`
- [ ] Logout clears user data

### Product Management
- [ ] Browse all products
- [ ] Search for products (with fallback)
- [ ] Filter by category
- [ ] Sort by price (low to high, high to low)
- [ ] View product details
- [ ] Create product with image upload
- [ ] Edit product (seller only)
- [ ] Delete product (seller or admin)

### Shopping Cart
- [ ] Add item to cart
- [ ] Remove item from cart
- [ ] Update quantity
- [ ] Cart badge shows correct count
- [ ] Cart persists on page reload

### Checkout Flow
- [ ] Select delivery address
- [ ] Change address mid-checkout
- [ ] View order summary with correct total
- [ ] Validate card details
- [ ] Validate card number (Luhn)
- [ ] Validate expiry date
- [ ] Place order successfully
- [ ] Order appears in /orders page

### Messaging
- [ ] Send message to user
- [ ] Receive message in inbox
- [ ] Reply to message
- [ ] Messages show in correct thread

### Admin Features
- [ ] Access admin dashboard (admin only)
- [ ] View user count metric
- [ ] View product count metric
- [ ] View active users metric
- [ ] Manage users (view, change roles)
- [ ] Manage products (view, delete)
- [ ] System status display

---

## Manual Testing Checklist

### 1. User Interface
- [ ] All pages render without errors
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Buttons are clickable
- [ ] Forms submit correctly
- [ ] Error messages display clearly
- [ ] Success messages show after actions
- [ ] Loading states display appropriately

### 2. Navigation
- [ ] Header links work
- [ ] Sidebar navigation (if present)
- [ ] Back/forward buttons work
- [ ] Deep links work directly
- [ ] Breadcrumbs (if present) are accurate

### 3. Forms
- [ ] All required fields validated
- [ ] Invalid input shows errors
- [ ] Special characters handled
- [ ] Long text fields truncate properly
- [ ] File uploads work
- [ ] Form data preserves on validation error
- [ ] Submit button disables during loading

### 4. Search Functionality
- [ ] Search returns relevant results
- [ ] Search is case-insensitive
- [ ] Partial matches work
- [ ] Empty search handled
- [ ] Special characters handled
- [ ] Results update page header

### 5. Performance
- [ ] Page load time < 3 seconds
- [ ] Search results < 1 second
- [ ] Image loading shows placeholders
- [ ] Smooth scrolling
- [ ] No console errors
- [ ] No memory leaks on component unmount

### 6. Security
- [ ] Passwords not visible in input
- [ ] Card data validated before submission
- [ ] No sensitive data in console
- [ ] CSRF tokens (when implemented)
- [ ] XSS protection via input sanitization
- [ ] No SQL injection vulnerabilities

---

## End-to-End Test Scenarios

### Scenario 1: Complete Purchase Flow
1. Sign up as new user
2. Browse products
3. Search for specific product
4. View product details
5. Add to cart
6. View cart
7. Go to checkout
8. Add delivery address
9. Enter payment details
10. Place order
11. View order in orders page

### Scenario 2: Admin Workflow
1. Login as admin (SUPER_ADMIN)
2. Redirected to admin dashboard
3. View metrics
4. Navigate to user management
5. Change user role
6. Navigate to product management
7. View all products
8. Delete a product
9. Logout

### Scenario 3: Messaging Between Users
1. User A logs in
2. Browse User B's products
3. Send message to User B
4. User A logs out
5. User B logs in
6. View message from User A
7. Reply to message
8. User B logs out
9. User A logs in
10. See reply in sent messages

---

## Bug Report Template

```
Title: [Brief description]

Severity: Critical | High | Medium | Low

Environment:
- Browser: Chrome / Firefox / Safari / Edge
- OS: Windows / Mac / Linux
- Device: Desktop / Tablet / Mobile

Steps to Reproduce:
1. 
2. 
3. 

Expected Result:
(What should happen)

Actual Result:
(What actually happened)

Screenshots/Videos:
(Attach if possible)

Console Errors:
(Copy any errors from browser console)
```

---

## Performance Benchmarks

### Target Metrics
- **Page Load**: < 3 seconds
- **Search Response**: < 1 second
- **Image Load**: < 2 seconds
- **API Response**: < 500ms
- **First Contentful Paint**: < 1.5 seconds
- **Lighthouse Score**: > 80

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Continuous Integration (Future)

### Automated Tests to Run
```bash
# Lint
npm run lint

# Unit tests
npm run test

# Build
npm run build

# E2E tests
npm run test:e2e
```

### Pre-commit Hooks
- Lint check
- Unit tests
- Build verification

---

## Common Issues & Solutions

### Issue: Search returns no results
**Solution**: Check if backend `/products/search` endpoint exists. Frontend has fallback to client-side filtering.

### Issue: Payment validation fails
**Solution**: Verify card format - number must be 16 digits, expiry MM/YY format, CVV 3-4 digits.

### Issue: Images not loading
**Solution**: Check image URL is valid and backend serves images correctly. Fallback to placeholder shown.

### Issue: Cart not persisting
**Solution**: Check localStorage is enabled and CartContext is properly initialized.

### Issue: Admin can't access dashboard
**Solution**: Verify user has proper role (SUPER_ADMIN, MODERATOR, or SUPPORT) from backend.

---

## Code Quality Standards

### ESLint Rules
- No console.log in production code
- No unused variables
- Proper error handling
- No nested ternaries

### Component Standards
- Functional components only
- Hooks for state management
- Memoization for heavy components
- Proper cleanup in useEffect

### API Standards
- All endpoints use proper HTTP methods
- Error responses include meaningful messages
- Rate limiting (when implemented)
- Request/response logging in dev mode

---

## Deployment Checklist

- [ ] All tests passing
- [ ] No console errors
- [ ] All lint warnings resolved
- [ ] Build succeeds without warnings
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] API base URL correct
- [ ] Performance metrics acceptable
- [ ] Backup created

---

## Accessibility (A11y)

### Requirements
- [ ] Keyboard navigation works
- [ ] Screen reader friendly (ARIA labels)
- [ ] Color contrast meets WCAG AA
- [ ] Focus states visible
- [ ] Form labels associated
- [ ] Images have alt text
- [ ] Video has captions

---

## Documentation Links

- Validation Utilities: `src/utils/validation.js`
- Error Handling: `src/utils/errorHandler.js`
- API Documentation: See individual API files in `src/api/`
- Component Props: Check JSDoc comments in components

---

**Last Updated**: December 10, 2025
**Version**: 1.0.0
**Status**: Ready for Testing ✅
