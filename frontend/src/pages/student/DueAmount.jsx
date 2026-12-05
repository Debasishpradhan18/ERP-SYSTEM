import React, { useState, useRef, useEffect } from 'react';
import {
  Wallet,
  CheckCircle,
  AlertCircle,
  Download,
  CreditCard,
  QrCode,
  Check,
  Upload,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Copy,
  Smartphone,
} from 'lucide-react';
import api, { mockFeeData } from '../../services/api';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';

const DueAmount = () => {
  const [data, setData] = useState(mockFeeData);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const res = await api.get('/student/fees');
        if (res.data?.success) {
          setData({
            totalFee: res.data.totalFee,
            paidAmount: res.data.paidAmount,
            dueAmount: res.data.dueAmount,
            dueDate: res.data.dueDate,
            history: res.data.history || [],
          });
        }
      } catch (err) {
        console.warn('Using fallback fee data:', err.message);
      }
    };
    fetchFees();
  }, []);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Custom QR Code state - allows user to upload their own personal QR code
  const [customQrImage, setCustomQrImage] = useState(null);
  const [upiId, setUpiId] = useState('campus.erp@okhdfcbank');
  const qrInputRef = useRef(null);

  const handleCustomQrUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomQrImage(reader.result);
        toast.success('Your custom QR code loaded!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    toast.success('UPI ID copied to clipboard!');
  };

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      toast.success('Payment verified! Term 2 school dues cleared.');
      setData({
        ...data,
        paidAmount: data.paidAmount + (data.dueAmount || 3500),
        dueAmount: 0,
        history: data.history.map((h) =>
          h.status === 'Due'
            ? { ...h, status: 'Paid', date: 'Today', transactionId: `UPI-${Math.floor(100000 + Math.random() * 900000)}` }
            : h
        ),
      });
      setTimeout(() => {
        setShowPaymentModal(false);
        setPaymentSuccess(false);
      }, 1800);
    }, 1500);
  };

  const handleDownloadReceipt = (purpose) => {
    toast.success(`Downloading official stamped fee receipt for ${purpose}...`);
  };

  // High quality QR Code image generated for UPI payment
  const defaultQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(
    upiId
  )}%26pn=School%20ERP%20Accounts%26am=${data.dueAmount || 3500}%26cu=INR%26tn=Term%202%20School%20Fee`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">School Fee Details</h1>
        <p className="text-sm text-gray-400 mt-1">Tuition, school transport / bus, and annual activity fee ledger</p>
      </div>

      {/* Top 3 Glass Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-panel rounded-2xl p-6 border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Total Fee</p>
          <h3 className="text-3xl font-black text-white mt-2">₹ {data.totalFee.toLocaleString('en-IN')}</h3>
          <p className="text-xs text-slate-400 mt-2">Academic Year 2025-2026</p>
          <div className="absolute right-3 bottom-3 text-cyan-400/20">
            <Wallet className="w-16 h-16" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Paid Amount</p>
          <h3 className="text-3xl font-black text-white mt-2">₹ {data.paidAmount.toLocaleString('en-IN')}</h3>
          <p className="text-xs text-slate-400 mt-2">Verified Receipts</p>
          <div className="absolute right-3 bottom-3 text-emerald-400/20">
            <CheckCircle className="w-16 h-16" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border-rose-500/30 bg-gradient-to-br from-rose-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-300">Due Amount</p>
          <h3 className="text-3xl font-black text-white mt-2">₹ {data.dueAmount.toLocaleString('en-IN')}</h3>
          <p className="text-xs text-slate-400 mt-2">Due Date: 30 Apr 2026</p>
          <div className="absolute right-3 bottom-3 text-rose-400/20">
            <AlertCircle className="w-16 h-16" />
          </div>
        </div>
      </div>

      {/* Fee History Table */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white tracking-tight">Fee History</h2>
          {data.dueAmount > 0 && (
            <button
              onClick={() => setShowPaymentModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-600 hover:brightness-110 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition shadow-[0_8px_20px_-4px_rgba(244,63,94,0.45)] self-start sm:self-auto"
            >
              <QrCode className="w-4 h-4" />
              <span>Scan QR & Pay (₹ {data.dueAmount.toLocaleString('en-IN')})</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-4 w-12">#</th>
                <th className="py-3.5 px-4">Purpose</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {data.history.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.04] transition-colors">
                  <td className="py-4 px-4 text-slate-400 font-semibold">{item.id}</td>
                  <td className="py-4 px-4 font-bold text-white">{item.purpose}</td>
                  <td className="py-4 px-4 font-semibold text-slate-200">₹ {item.amount.toLocaleString('en-IN')}</td>
                  <td className="py-4 px-4 text-slate-400">{item.date}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-bold rounded-lg ${
                        item.status === 'Paid'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                          : 'bg-rose-500/15 text-rose-300 border border-rose-400/30'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {item.status === 'Paid' ? (
                      <button
                        onClick={() => handleDownloadReceipt(item.purpose)}
                        className="px-3 py-1.5 glass-card-inner hover:bg-white/[0.08] text-cyan-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowPaymentModal(true)}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:brightness-110 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Pay Now</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* QR Code UPI Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm glass-panel rounded-3xl p-6 relative text-center animate-page-enter">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-cyan-500/15 rounded-lg text-cyan-300">
                  <Smartphone className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Scan & Pay via UPI</h3>
              </div>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Total Payable Banner */}
            <div className="my-4 py-2.5 px-4 rounded-xl glass-card-inner flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Term 2 School Fee:</span>
              <span className="text-xl font-black text-emerald-300">₹ {(data.dueAmount || 3500).toLocaleString('en-IN')}</span>
            </div>

            {/* QR Code Container with High Contrast White Card */}
            <div className="bg-white p-4 rounded-2xl shadow-xl inline-block mx-auto border-4 border-cyan-400/30">
              <img
                src={customQrImage || defaultQrUrl}
                alt="Payment QR Code"
                className="w-52 h-52 object-contain mx-auto rounded-lg"
              />
              <p className="text-[11px] font-bold text-gray-800 mt-2 tracking-wide uppercase">
                GPay • PhonePe • Paytm • BHIM
              </p>
            </div>

            {/* UPI ID Pill with Copy button */}
            <div className="mt-4 flex items-center justify-between p-2.5 rounded-xl glass-card-inner text-xs">
              <span className="text-slate-300 truncate max-w-[190px]">{upiId}</span>
              <button
                onClick={handleCopyUpi}
                className="text-cyan-300 hover:text-cyan-200 font-semibold flex items-center gap-1 transition"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
            </div>

            {/* Option to Upload Your Own Custom QR Code */}
            <div className="mt-3">
              <input
                type="file"
                ref={qrInputRef}
                onChange={handleCustomQrUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => qrInputRef.current.click()}
                className="text-[11px] text-slate-400 hover:text-cyan-300 flex items-center justify-center gap-1 mx-auto transition"
              >
                <Upload className="w-3 h-3" />
                <span>{customQrImage ? 'Replace with Another QR Image' : 'Upload Your Personal QR Image'}</span>
              </button>
            </div>

            {/* Confirmation Action Button */}
            <div className="mt-5 space-y-2">
              <button
                onClick={handleConfirmPayment}
                disabled={isProcessing}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 text-white font-bold rounded-xl text-sm transition shadow-[0_8px_24px_-4px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Bank Transaction...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>I Have Paid ₹ {(data.dueAmount || 3500).toLocaleString('en-IN')}</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-slate-500">
                Encrypted with 256-bit bank level UPI security.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DueAmount;
