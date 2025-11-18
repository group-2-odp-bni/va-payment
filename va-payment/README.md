# VA Payment Client (Mock BNI Virtual Account)

Mock frontend client that simulates BNI mobile banking for Virtual Account payment processing.

## Overview

This Next.js application simulates the user experience of paying a Virtual Account through BNI mobile banking. It demonstrates a realistic payment flow with inquiry validation before processing payment.

## Architecture

```
User
  ↓
VA Payment Client (Next.js - Port 3000)
  ↓ (no auth)
Mock Payment Service (Go - Port 8090)
  ↓ (X-API-Key)
API Gateway (Port 8080)
  ↓
Transaction Service (Port 8084)
```

## Features

- ✅ VA number input with validation
- ✅ Automatic inquiry to fetch payment details
- ✅ Read-only amount display (from merchant)
- ✅ VA status validation (must be ACTIVE)
- ✅ Expiry countdown display
- ✅ Balance sufficiency check
- ✅ Payment confirmation screen
- ✅ Success screen with payment reference

## User Flow

1. **VA Input** - User enters VA number
2. **Inquiry** - System fetches VA details from mock payment service
3. **Payment Detail** - Display amount, expiry, status (read-only)
4. **Confirmation** - User confirms payment
5. **Processing** - System processes payment via mock payment service
6. **Success** - Display payment reference and timestamp

## Setup

### Prerequisites

- Node.js 18+ installed
- Mock Payment Service running on port 8090
- API Gateway running on port 8080
- Transaction Service running on port 8084

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## API Integration

### Inquiry Endpoint

**URL:** `GET http://localhost:8090/inquiry?va_number={vaNumber}`

**Called by:** `useInquiry` hook when user proceeds from VA input

**Response:**
```json
{
  "success": true,
  "data": {
    "vaNumber": "8001234567890123",
    "amount": 100000,
    "status": "ACTIVE",
    "provider": "BNI_VA",
    "expiresAt": "2025-01-05T10:00:00Z",
    "transactionId": "uuid",
    "transactionRef": "TXN-202501-XXXXX"
  }
}
```

### Payment Endpoint

**URL:** `POST http://localhost:8090/pay`

**Called by:** `usePayment` hook when user confirms payment

**Request:**
```json
{
  "va_number": "8001234567890123",
  "amount": 100000
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "reference_id": "mock-ref-1704441600",
    "va_number": "8001234567890123",
    "amount": 100000,
    "timestamp": "2025-01-05T08:00:00+07:00"
  }
}
```

## Components

### 1. VANumberInput
- Input field for VA number (16 digits)
- Validation and formatting
- Navigation to payment detail

### 2. PaymentDetail
- **Uses `useInquiry` hook** to fetch VA details
- Displays loading state while fetching
- Shows error if VA not found or invalid
- Displays read-only amount from inquiry
- Shows VA expiry countdown
- Validates:
  - VA status must be ACTIVE
  - Balance sufficiency
- Navigation to confirmation

### 3. PaymentConfirmation
- Review payment details
- Shows total amount
- Source account info
- Confirm button to execute payment

### 4. PaymentSuccess
- Payment confirmation screen
- Reference ID display
- Timestamp
- Back to home button

## Hooks

### useInquiry
Fetches Virtual Account details before payment.

```typescript
const { data, error, loading } = useInquiry(vaNumber);
```

**Features:**
- Auto-fetches on vaNumber change
- Loading state management
- Error handling
- Response type safety

### usePayment
Processes payment execution.

```typescript
const { data, error, loading, executePayment, reset } = usePayment();

await executePayment({ va_number, amount });
```

**Features:**
- Payment execution
- Loading state
- Error handling
- Reset function

## Validation Rules

### VA Number
- Must be 16 digits
- Numeric only

### VA Status
- Must be ACTIVE to proceed
- EXPIRED/PAID/CANCELLED not allowed

### Amount
- Read-only (fetched from inquiry)
- Must not exceed account balance
- No manual input allowed

### Expiry
- VA must not be expired
- Shows countdown timer

## Error Handling

### VA Not Found
```
Display: "VA tidak valid atau tidak ditemukan"
Action: User must enter different VA number
```

### VA Expired
```
Display: "VA Status: EXPIRED - Virtual Account tidak dapat digunakan"
Action: Cannot proceed with payment
```

### Insufficient Balance
```
Display: "Saldo tidak mencukupi untuk melakukan pembayaran ini"
Action: Cannot proceed with payment
```

### Payment Failed
```
Display: Error message from API
Action: User can retry or go back
```

## Development Notes

### Environment
- Default port: 3000
- Mock Payment Service URL: `http://localhost:8090`
- No authentication required (simulates external client)

### Key Differences from Previous Version
1. ✅ **No manual amount input** - amount comes from inquiry
2. ✅ **Inquiry before payment detail** - validates VA before showing details
3. ✅ **Read-only amount display** - user cannot modify amount
4. ✅ **Status validation** - only ACTIVE VAs can be paid
5. ✅ **Expiry display** - shows countdown timer

### Mock Data
- Source account: TAPLUS DIGITAL
- Balance: Rp 2,304,000,000
- Account name: Virtual Account Payment

## Testing Flow

### Test Successful Payment

1. Init topup in main application to get VA number
2. Open VA Payment Client at http://localhost:3000
3. Enter VA number
4. Verify inquiry fetches correct amount
5. Verify status shows ACTIVE
6. Verify expiry countdown appears
7. Click "Lanjut" to confirmation
8. Click "Transaksi Sekarang"
9. Verify success screen shows reference ID

### Test Error Cases

**VA Not Found:**
- Enter invalid VA number
- Should show error message

**VA Expired:**
- Use VA past expiry time
- Should show status warning and disable payment

**Insufficient Balance:**
- Create VA with amount > 2,304,000,000
- Should show balance error

## Project Structure

```
va-payment/
├── app/
│   ├── components/
│   │   ├── VANumberInput.tsx
│   │   ├── PaymentDetail.tsx       # Updated with inquiry
│   │   ├── PaymentConfirmation.tsx
│   │   └── PaymentSuccess.tsx
│   ├── hooks/
│   │   ├── useInquiry.ts          # New inquiry hook
│   │   └── usePayment.ts
│   ├── page.tsx                    # Updated flow
│   └── layout.tsx
├── public/
├── package.json
└── README.md
```

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide Icons

## License

This is a mock/demo application for educational purposes.
