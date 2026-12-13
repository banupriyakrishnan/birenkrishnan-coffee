import { QRCodeSVG } from 'qrcode.react';
import { rupees, shop } from '@/data/shop';

/** Shown after an order is sent with GPay / UPI chosen: the amount, the QR and the GPay number. */
export default function PayPanel({ amount, onBack, onDone }) {
  const link = `upi://pay?pa=${shop.upiId}&pn=${encodeURIComponent('BK Coffee')}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent('BK Coffee order')}`;
  return (
    <div className="p-6 text-center">
      <h2 id="order-title" className="px-10 text-2xl">Pay {rupees(amount)} with GPay</h2>
      <p className="mt-2 text-mocha">First press send in WhatsApp, so we get your order.</p>

      {shop.upiId ? (
        <>
          <div className="mx-auto mt-4 w-fit rounded-2xl border-2 border-gold bg-white p-4">
            <QRCodeSVG value={link} size={200} level="M" marginSize={1} title={`QR code to pay BK Coffee ${rupees(amount)}`} />
          </div>
          <p className="mt-3 font-semibold">Scan with GPay, PhonePe or any UPI app</p>
          <a href={link} className="btn mt-3 w-full bg-mocha text-white hover:bg-espresso md:hidden">Open my UPI app</a>
        </>
      ) : (
        process.env.NODE_ENV !== 'production' && (
          <p className="mx-auto mt-4 grid size-52 place-items-center rounded-2xl border-2 border-dashed border-latte p-5 text-mocha">
            Your QR code shows here once upiId is filled in (data/shop.js).
          </p>
        )
      )}

      {shop.gpayNumber && (
        <p className="mt-4 rounded-xl bg-sand px-4 py-3">
          {shop.upiId ? 'Or pay' : 'Pay'} in GPay to <strong className="whitespace-nowrap select-all">{shop.gpayNumber}</strong>
        </p>
      )}
      <p className="mt-3 text-sm text-mocha">Then share the payment screenshot with us on WhatsApp.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={onBack} className="btn border border-mocha text-mocha hover:bg-sand">Back to order</button>
        <button type="button" onClick={onDone} className="btn bg-mocha text-white hover:bg-espresso">Done</button>
      </div>
    </div>
  );
}
