import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdArrowBack, MdCreditCard, MdAccountBalance, MdPayment, MdRadioButtonUnchecked, MdRadioButtonChecked } from 'react-icons/md';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const PaymentPage = () => {
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [savedCards] = useState([
    { id: 1, last4: '5678', expiry: '10/25', type: 'visa' },
    { id: 2, last4: '1234', expiry: '08/26', type: 'mastercard' },
  ]);
  const [savedUPI] = useState([
    { id: 1, upiId: 'john@oksbi' },
  ]);

  const handleContinue = () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    localStorage.setItem('selectedPayment', JSON.stringify(selectedPayment));
    navigate('/checkout/review');
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <button style={styles.backBtn} onClick={() => navigate('/checkout/address')}>
            <MdArrowBack />
          </button>
          <h1 style={styles.headerTitle}>Payment</h1>
        </div>

        {/* Progress Indicator */}
        <div style={styles.progressContainer}>
          <div style={styles.progressStep}>
            <div style={{...styles.progressDot, ...styles.progressDotComplete}}>✓</div>
            <span style={{...styles.progressLabel, ...styles.progressLabelComplete}}>Address</span>
          </div>
          <div style={{...styles.progressLine, ...styles.progressLineComplete}}></div>
          <div style={{...styles.progressStep, ...styles.progressStepActive}}>
            <div style={{...styles.progressDot, ...styles.progressDotActive}}>2</div>
            <span style={{...styles.progressLabel, ...styles.progressLabelActive}}>Payment</span>
          </div>
          <div style={styles.progressLine}></div>
          <div style={styles.progressStep}>
            <div style={styles.progressDot}>3</div>
            <span style={styles.progressLabel}>Confirm</span>
          </div>
        </div>

        {/* Content */}
        <div style={styles.content}>
          {/* View Order Summary */}
          <button
            style={styles.summaryToggle}
            onClick={() => setShowOrderSummary(!showOrderSummary)}
          >
            <span style={styles.summaryToggleText}>View Order Summary</span>
            {showOrderSummary ? <FaChevronUp /> : <FaChevronDown />}
          </button>

          {showOrderSummary && (
            <div style={styles.orderSummary}>
              <div style={styles.summaryRow}>
                <span>3 Items</span>
                <span>$42.50</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Shipping</span>
                <span>$5.00</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Tax</span>
                <span>$3.80</span>
              </div>
              <div style={{...styles.summaryRow, ...styles.summaryTotal}}>
                <span>Total</span>
                <span>$51.30</span>
              </div>
            </div>
          )}

          {/* Saved Payment Methods */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Saved Payment Methods</h2>
            
            {savedCards.map((card) => (
              <div
                key={card.id}
                style={{
                  ...styles.paymentCard,
                  ...(selectedPayment?.type === 'card' && selectedPayment?.id === card.id ? styles.paymentCardSelected : {})
                }}
                onClick={() => setSelectedPayment({ type: 'card', id: card.id, ...card })}
              >
                <div style={styles.paymentRadio}>
                  {selectedPayment?.type === 'card' && selectedPayment?.id === card.id ? (
                    <MdRadioButtonChecked style={{fontSize: '24px', color: '#FF6B35'}} />
                  ) : (
                    <MdRadioButtonUnchecked style={{fontSize: '24px', color: '#999'}} />
                  )}
                </div>
                <div style={styles.paymentIcon}>
                  <MdCreditCard style={{fontSize: '32px', color: '#666'}} />
                </div>
                <div style={styles.paymentInfo}>
                  <h3 style={styles.paymentTitle}>•••• •••• •••• {card.last4}</h3>
                  <p style={styles.paymentSubtitle}>Expires {card.expiry}</p>
                </div>
              </div>
            ))}

            {savedUPI.map((upi) => (
              <div
                key={upi.id}
                style={{
                  ...styles.paymentCard,
                  ...(selectedPayment?.type === 'upi' && selectedPayment?.id === upi.id ? styles.paymentCardSelected : {})
                }}
                onClick={() => setSelectedPayment({ type: 'upi', id: upi.id, ...upi })}
              >
                <div style={styles.paymentRadio}>
                  {selectedPayment?.type === 'upi' && selectedPayment?.id === upi.id ? (
                    <MdRadioButtonChecked style={{fontSize: '24px', color: '#FF6B35'}} />
                  ) : (
                    <MdRadioButtonUnchecked style={{fontSize: '24px', color: '#999'}} />
                  )}
                </div>
                <div style={styles.paymentIcon}>
                  <MdAccountBalance style={{fontSize: '32px', color: '#666'}} />
                </div>
                <div style={styles.paymentInfo}>
                  <h3 style={styles.paymentTitle}>•••• •••• •••• {upi.upiId.slice(-4)}</h3>
                  <p style={styles.paymentSubtitle}>UPI ID</p>
                </div>
              </div>
            ))}
          </div>

          {/* Other Payment Options */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Other Payment Options</h2>
            
            <div
              style={{
                ...styles.paymentCard,
                ...(selectedPayment?.type === 'card-new' ? styles.paymentCardSelected : {})
              }}
              onClick={() => setSelectedPayment({ type: 'card-new' })}
            >
              <div style={styles.paymentRadio}>
                {selectedPayment?.type === 'card-new' ? (
                  <MdRadioButtonChecked style={{fontSize: '24px', color: '#FF6B35'}} />
                ) : (
                  <MdRadioButtonUnchecked style={{fontSize: '24px', color: '#999'}} />
                )}
              </div>
              <div style={styles.paymentIcon}>
                <MdCreditCard style={{fontSize: '32px', color: '#666'}} />
              </div>
              <div style={styles.paymentInfo}>
                <h3 style={styles.paymentTitle}>Credit / Debit Card</h3>
              </div>
            </div>

            <div
              style={{
                ...styles.paymentCard,
                ...(selectedPayment?.type === 'upi-new' ? styles.paymentCardSelected : {})
              }}
              onClick={() => setSelectedPayment({ type: 'upi-new' })}
            >
              <div style={styles.paymentRadio}>
                {selectedPayment?.type === 'upi-new' ? (
                  <MdRadioButtonChecked style={{fontSize: '24px', color: '#FF6B35'}} />
                ) : (
                  <MdRadioButtonUnchecked style={{fontSize: '24px', color: '#999'}} />
                )}
              </div>
              <div style={styles.paymentIcon}>
                <MdAccountBalance style={{fontSize: '32px', color: '#666'}} />
              </div>
              <div style={styles.paymentInfo}>
                <h3 style={styles.paymentTitle}>UPI</h3>
              </div>
            </div>

            <div
              style={{
                ...styles.paymentCard,
                ...(selectedPayment?.type === 'cod' ? styles.paymentCardSelected : {})
              }}
              onClick={() => setSelectedPayment({ type: 'cod' })}
            >
              <div style={styles.paymentRadio}>
                {selectedPayment?.type === 'cod' ? (
                  <MdRadioButtonChecked style={{fontSize: '24px', color: '#FF6B35'}} />
                ) : (
                  <MdRadioButtonUnchecked style={{fontSize: '24px', color: '#999'}} />
                )}
              </div>
              <div style={styles.paymentIcon}>
                <MdPayment style={{fontSize: '32px', color: '#666'}} />
              </div>
              <div style={styles.paymentInfo}>
                <h3 style={styles.paymentTitle}>Cash on Delivery</h3>
              </div>
            </div>
          </div>

          {/* Secure Payment Badge */}
          <div style={styles.securityBadge}>
            <span style={styles.securityIcon}>🔒</span>
            <span style={styles.securityText}>100% Secure Payments</span>
          </div>

          {/* Continue Button */}
          <button style={styles.continueBtn} onClick={handleContinue}>
            Proceed to Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: '#F5F5F5',
    minHeight: '100vh',
    paddingBottom: '40px',
  },
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: 'white',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 20px',
    borderBottom: '1px solid #E0E0E0',
    backgroundColor: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  backBtn: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    padding: '8px',
    marginRight: '12px',
    display: 'flex',
    alignItems: 'center',
    color: '#333',
  },
  headerTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  },
  progressContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 20px',
    backgroundColor: 'white',
  },
  progressStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  progressStepActive: {},
  progressDot: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#E0E0E0',
    color: '#999',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '600',
  },
  progressDotActive: {
    backgroundColor: '#FF6B35',
    color: 'white',
  },
  progressDotComplete: {
    backgroundColor: '#4CAF50',
    color: 'white',
  },
  progressLabel: {
    fontSize: '12px',
    color: '#999',
    fontWeight: '500',
  },
  progressLabelActive: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  progressLabelComplete: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  progressLine: {
    width: '60px',
    height: '2px',
    backgroundColor: '#E0E0E0',
    margin: '0 8px',
    marginBottom: '24px',
  },
  progressLineComplete: {
    backgroundColor: '#4CAF50',
  },
  content: {
    padding: '20px',
  },
  summaryToggle: {
    width: '100%',
    padding: '14px',
    backgroundColor: 'white',
    border: '1px solid #E0E0E0',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    marginBottom: '16px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  },
  summaryToggleText: {},
  orderSummary: {
    padding: '16px',
    backgroundColor: '#F9F9F9',
    borderRadius: '8px',
    marginBottom: '24px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    fontSize: '14px',
    color: '#666',
  },
  summaryTotal: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#333',
    paddingTop: '12px',
    borderTop: '1px solid #E0E0E0',
    marginTop: '8px',
  },
  section: {
    marginBottom: '32px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '16px',
  },
  paymentCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px',
    border: '2px solid #E0E0E0',
    borderRadius: '12px',
    marginBottom: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    backgroundColor: 'white',
  },
  paymentCardSelected: {
    borderColor: '#FF6B35',
    backgroundColor: '#FFF5F0',
  },
  paymentRadio: {
    flexShrink: 0,
  },
  paymentIcon: {
    flexShrink: 0,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 4px 0',
  },
  paymentSubtitle: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
  },
  securityBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: '#F0F8FF',
    borderRadius: '8px',
    marginBottom: '24px',
  },
  securityIcon: {
    fontSize: '20px',
  },
  securityText: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1976D2',
  },
  continueBtn: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#FF6B35',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default PaymentPage;

